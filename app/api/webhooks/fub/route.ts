/**
 * Follow Up Boss Webhook Handler
 *
 * Handles real-time events from FUB:
 * - peopleCreated
 * - peopleUpdated
 * - peopleDeleted
 * - peopleStageUpdated
 * - peopleTagsCreated
 */

import { NextRequest, NextResponse } from "next/server";
import {
  FollowUpBossClient,
  type FUBPerson,
  getFubApiKey,
  getFubSystemKey,
} from "@/lib/fub/client";
import { verifyWebhookSignature } from "@/lib/fub/webhook-signature";
import { ClaudeClient } from "@/lib/claude/client";
import { propertySearchTemplate } from "@/lib/claude/prompt-templates";

interface FubWebhookEventData {
  id: number;
  name?: string;
  stage?: string;
  tags?: string[];
  changes?: {
    emails?: unknown;
    phones?: unknown;
    stage?: string;
  };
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

function isWebhookEventData(value: unknown): value is FubWebhookEventData {
  return (
    Boolean(value) &&
    typeof value === "object" &&
    typeof (value as { id?: unknown }).id === "number"
  );
}

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();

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
      const signature =
        request.headers.get("x-fub-signature") ||
        request.headers.get("fub-signature");
      if (!verifyWebhookSignature(signature, rawBody, webhookSecret)) {
        return NextResponse.json(
          { error: "Invalid webhook signature" },
          { status: 403 },
        );
      }
    }

    let body: { event?: string; data?: unknown };
    try {
      body = JSON.parse(rawBody) as { event?: string; data?: unknown };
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

    const { event, data } = body;
    if (!event || !isWebhookEventData(data)) {
      return NextResponse.json(
        { error: "Missing event or valid person data" },
        { status: 400 },
      );
    }

    console.log(`[FUB Webhook] Received event: ${event}`);

    switch (event) {
      case "peopleCreated":
        await handlePersonCreated(data);
        break;

      case "peopleUpdated":
        await handlePersonUpdated(data);
        break;

      case "peopleStageUpdated":
        await handleStageUpdated(data);
        break;

      case "peopleTagsCreated":
        await handleTagsCreated(data);
        break;

      case "peopleDeleted":
        await handlePersonDeleted(data);
        break;

      default:
        console.log(`[FUB Webhook] Unhandled event: ${event}`);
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

async function handlePersonCreated(data: FubWebhookEventData) {
  console.log(`[FUB] New person created: ${data.name || data.id}`);

  const fub = createFubClient();

  try {
    const person = await fub.getPerson(data.id);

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

async function handlePersonUpdated(data: FubWebhookEventData) {
  console.log(`[FUB] Person updated: ${data.name || data.id}`);

  const changes = data.changes || {};

  if (changes.emails || changes.phones) {
    await checkForDuplicates(data.id);
  }

  if (changes.stage === "Active Buyer") {
    await triggerPropertySearch(data.id);
  }
}

async function handleStageUpdated(data: FubWebhookEventData) {
  console.log(`[FUB] Stage updated for ${data.name || data.id}: ${data.stage}`);

  const fub = createFubClient();

  try {
    switch (data.stage) {
      case "Active Buyer":
        await fub.addTag(data.id, "active-buyer");
        await triggerPropertySearch(data.id);
        break;

      case "Active Seller":
        await fub.addTag(data.id, "active-seller");
        break;

      case "Under Contract":
        await fub.addTag(data.id, "under-contract");
        break;

      case "Closed":
        await fub.addTag(data.id, "closed");
        break;
    }

    await fub.createEvent({
      source: "automation",
      type: "Stage Change",
      message: `Stage updated to: ${data.stage || "unknown"}`,
      personId: data.id,
    });
  } catch (error) {
    console.error("[FUB] Error handling stage update:", error);
  }
}

async function handleTagsCreated(data: FubWebhookEventData) {
  console.log(
    `[FUB] Tags added to ${data.name || data.id}: ${data.tags?.join(", ")}`,
  );

  const fub = createFubClient();

  for (const tag of data.tags || []) {
    switch (tag.toLowerCase()) {
      case "summerlin":
      case "henderson":
      case "green valley":
        await triggerPropertySearch(data.id, tag);
        break;

      case "luxury":
        await fub.createEvent({
          source: "automation",
          type: "Note",
          message:
            "Tagged as luxury buyer - recommend Ridges, Southern Highlands",
          personId: data.id,
        });
        break;

      case "55+":
        await fub.createEvent({
          source: "automation",
          type: "Note",
          message:
            "Tagged as 55+ - recommend Sun City Summerlin, Sun City Anthem",
          personId: data.id,
        });
        break;
    }
  }
}

async function handlePersonDeleted(data: FubWebhookEventData) {
  console.log(`[FUB] Person deleted: ${data.id}`);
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
