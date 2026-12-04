/**
 * Follow Up Boss Webhook Handler
 *
 * Handles real-time events from FUB:
 * - peopleCreated
 * - peopleUpdated
 * - peopleDeleted
 * - peopleStageUpdated
 * - peopleTagsCreated
 *
 * FUB posts a pointer, not the record: `resourceIds` lists the affected
 * person ids and `data` is only present on some events. FUB does not sign
 * deliveries, so the callback URL carries `?token=<FUB_WEBHOOK_SECRET>`.
 */

import { NextRequest, NextResponse } from "next/server";
import {
  FollowUpBossClient,
  type FUBPerson,
  getFubApiKey,
  getFubSystemKey,
} from "@/lib/fub/client";
import { verifyWebhookToken } from "@/lib/fub/webhook-token";
import { ClaudeClient } from "@/lib/claude/client";
import { propertySearchTemplate } from "@/lib/claude/prompt-templates";

interface FubWebhookData {
  stage?: string;
  tags?: string[];
  changes?: {
    emails?: unknown;
    phones?: unknown;
    stage?: string;
  };
}

interface FubWebhookBody {
  event?: string;
  resourceIds?: unknown;
  data?: unknown;
}

function createFubClient(): FollowUpBossClient {
  const apiKey = getFubApiKey();
  if (!apiKey) {
    throw new Error("FUB_API_KEY_NOT_CONFIGURED");
  }
  return new FollowUpBossClient({
    apiKey,
    systemKey: getFubSystemKey(),
  });
}

function parsePersonIds(resourceIds: unknown): number[] {
  if (!Array.isArray(resourceIds)) return [];
  const ids = resourceIds.filter(
    (id): id is number => Number.isInteger(id) && id > 0,
  );
  return Array.from(new Set(ids));
}

function parseWebhookData(value: unknown): FubWebhookData {
  return value && typeof value === "object" ? (value as FubWebhookData) : {};
}

export async function POST(request: NextRequest) {
  try {
    const webhookSecret = process.env.FUB_WEBHOOK_SECRET?.trim();
    if (!webhookSecret) {
      if (process.env.NODE_ENV === "production") {
        console.error("[FUB Webhook] FUB_WEBHOOK_SECRET is not configured");
        return NextResponse.json(
          { error: "Webhook verification not configured" },
          { status: 503 },
        );
      }
    } else {
      const token = request.nextUrl.searchParams.get("token");
      if (!verifyWebhookToken(token, webhookSecret)) {
        return NextResponse.json(
          { error: "Invalid webhook token" },
          { status: 403 },
        );
      }
    }

    const rawBody = await request.text();

    let body: FubWebhookBody;
    try {
      body = JSON.parse(rawBody) as FubWebhookBody;
    } catch {
      return NextResponse.json(
        { error: "Invalid request body" },
        { status: 400 },
      );
    }

    if (!getFubApiKey()) {
      console.error("[FUB Webhook] Follow Up Boss API key is not configured");
      return NextResponse.json(
        { error: "Webhook processing failed" },
        { status: 500 },
      );
    }

    const event = body.event;
    const personIds = parsePersonIds(body.resourceIds);
    if (!event || personIds.length === 0) {
      return NextResponse.json(
        { error: "Missing event or resourceIds" },
        { status: 400 },
      );
    }

    console.log(
      `[FUB Webhook] Received event: ${event} for ${personIds.length} person(s)`,
    );

    const data = parseWebhookData(body.data);
    for (const personId of personIds) {
      await dispatchEvent(event, personId, data);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[FUB Webhook] Error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 },
    );
  }
}

async function dispatchEvent(
  event: string,
  personId: number,
  data: FubWebhookData,
) {
  switch (event) {
    case "peopleCreated":
      await handlePersonCreated(personId);
      break;

    case "peopleUpdated":
      await handlePersonUpdated(personId, data);
      break;

    case "peopleStageUpdated":
      await handleStageUpdated(personId, data);
      break;

    case "peopleTagsCreated":
      await handleTagsCreated(personId, data);
      break;

    case "peopleDeleted":
      console.log(`[FUB] Person deleted: ${personId}`);
      break;

    default:
      console.log(`[FUB Webhook] Unhandled event: ${event}`);
  }
}

async function handlePersonCreated(personId: number) {
  console.log(`[FUB] New person created: ${personId}`);

  const fub = createFubClient();

  try {
    const person = await fub.getPerson(personId);

    if (process.env.ANTHROPIC_API_KEY) {
      await qualifyLeadWithAI(person, fub);
    }

    await fub.addTag(person.id, "website-lead");

    await fub.createEvent({
      source: "website",
      type: "Note",
      message: "New lead captured from website",
      personId: person.id,
      data: {
        source: person.source || "website",
        stage: person.stage || "new",
      },
    });
  } catch (error) {
    console.error("[FUB] Error processing new person:", error);
  }
}

async function handlePersonUpdated(personId: number, data: FubWebhookData) {
  console.log(`[FUB] Person updated: ${personId}`);

  const changes = data.changes || {};

  if (changes.emails || changes.phones) {
    await checkForDuplicates(personId);
  }

  if (changes.stage === "Active Buyer") {
    await triggerPropertySearch(personId);
  }
}

async function handleStageUpdated(personId: number, data: FubWebhookData) {
  const fub = createFubClient();

  try {
    const stage = data.stage ?? (await fub.getPerson(personId)).stage;
    console.log(`[FUB] Stage updated for ${personId}: ${stage}`);

    switch (stage) {
      case "Active Buyer":
        await fub.addTag(personId, "active-buyer");
        await triggerPropertySearch(personId);
        break;

      case "Active Seller":
        await fub.addTag(personId, "active-seller");
        break;

      case "Under Contract":
        await fub.addTag(personId, "under-contract");
        break;

      case "Closed":
        await fub.addTag(personId, "closed");
        break;
    }

    await fub.createEvent({
      source: "automation",
      type: "Stage Change",
      message: `Stage updated to: ${stage || "unknown"}`,
      personId,
    });
  } catch (error) {
    console.error("[FUB] Error handling stage update:", error);
  }
}

async function handleTagsCreated(personId: number, data: FubWebhookData) {
  const tags = data.tags ?? [];
  console.log(`[FUB] Tags added to ${personId}: ${tags.join(", ")}`);

  const fub = createFubClient();

  for (const tag of tags) {
    switch (tag.toLowerCase()) {
      case "summerlin":
      case "henderson":
      case "green valley":
        await triggerPropertySearch(personId, tag);
        break;

      case "luxury":
        await fub.createEvent({
          source: "automation",
          type: "Note",
          message:
            "Tagged as luxury buyer - recommend Ridges, Southern Highlands",
          personId,
        });
        break;

      case "55+":
        await fub.createEvent({
          source: "automation",
          type: "Note",
          message:
            "Tagged as 55+ - recommend Sun City Summerlin, Sun City Anthem",
          personId,
        });
        break;
    }
  }
}

async function qualifyLeadWithAI(person: FUBPerson, fub: FollowUpBossClient) {
  try {
    const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
    if (!apiKey) return;

    const claude = new ClaudeClient({ apiKey });

    const context = `
New lead information:
- Name: ${person.name || "Unknown"}
- Source: ${person.source || "Unknown"}
- Stage: ${person.stage || "New"}
- Tags: ${person.tags?.join(", ") || "None"}
- Custom fields: ${JSON.stringify(person.customFields || {})}

Based on this information, provide a brief lead qualification summary and recommended next steps.
    `.trim();

    const response = await claude.sendMessage({
      messages: [{ role: "user", content: context }],
      systemPrompt: propertySearchTemplate.system,
      maxTokens: 500,
      enableCache: false,
    });

    await fub.createEvent({
      source: "ai-assistant",
      type: "Note",
      message: `AI Lead Qualification:\n\n${response.content}`,
      personId: person.id,
      data: {
        aiQualification: true,
        cost: response.cost.total,
      },
    });

    console.log(`[FUB] AI qualification added for ${person.name}`);
  } catch (error) {
    console.error("[FUB] Error qualifying lead with AI:", error);
  }
}

async function checkForDuplicates(personId: number) {
  const fub = createFubClient();

  try {
    const person = await fub.getPerson(personId);

    if (person.emails && person.emails.length > 0) {
      const duplicates = await fub.listPeople({
        email: person.emails[0].value,
        limit: 10,
      });

      if (duplicates.people.length > 1) {
        await fub.createEvent({
          source: "automation",
          type: "Note",
          message: `Potential duplicate found - ${duplicates.people.length} contacts with this email`,
          personId,
        });
      }
    }

    if (person.phones && person.phones.length > 0) {
      const duplicates = await fub.listPeople({
        phone: person.phones[0].value,
        limit: 10,
      });

      if (duplicates.people.length > 1) {
        await fub.createEvent({
          source: "automation",
          type: "Note",
          message: `Potential duplicate found - ${duplicates.people.length} contacts with this phone`,
          personId,
        });
      }
    }
  } catch (error) {
    console.error("[FUB] Error checking duplicates:", error);
  }
}

async function triggerPropertySearch(personId: number, neighborhood?: string) {
  const fub = createFubClient();

  try {
    const person = await fub.getPerson(personId);

    const budget = person.customFields?.budget;
    const bedrooms = person.customFields?.bedrooms;
    const bathrooms = person.customFields?.bathrooms;

    let searchNote = `Property search criteria:\n`;
    if (neighborhood) searchNote += `- Area: ${neighborhood}\n`;
    if (budget) searchNote += `- Budget: ${String(budget)}\n`;
    if (bedrooms) searchNote += `- Bedrooms: ${String(bedrooms)}\n`;
    if (bathrooms) searchNote += `- Bathrooms: ${String(bathrooms)}\n`;

    await fub.createEvent({
      source: "automation",
      type: "Property Search",
      message: searchNote,
      personId,
      data: {
        neighborhood,
        budget,
        bedrooms,
        bathrooms,
      },
    });

    console.log(`[FUB] Property search triggered for ${person.name}`);
  } catch (error) {
    console.error("[FUB] Error triggering property search:", error);
  }
}
