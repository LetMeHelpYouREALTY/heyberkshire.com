/**
 * Claude API Route - Optimized Chat Endpoint
 *
 * Features:
 * - Prompt caching (90% cost savings)
 * - Response caching (reduce duplicate queries)
 * - Rate limiting
 * - Cost tracking
 * - Streaming support
 * - Error handling
 */

import { NextRequest, NextResponse } from "next/server";
import { ClaudeClient, type ClaudeMessage } from "@/lib/claude/client";
import { defaultCache } from "@/lib/claude/cache";
import {
  realEstateAgentTemplate,
  propertySearchTemplate,
  homeValuationTemplate,
  customerSupportTemplate,
} from "@/lib/claude/prompt-templates";
import {
  checkRateLimit,
  claudeAiLimiter,
  getClientId,
  getRateLimitHeaders,
} from "@/lib/rate-limit";

const MAX_MESSAGES = 20;
const MAX_MESSAGE_LENGTH = 4000;

let cachedClient: ClaudeClient | null = null;
let cachedApiKey = "";

function getClaudeClient(apiKey: string): ClaudeClient {
  if (!cachedClient || cachedApiKey !== apiKey) {
    cachedClient = new ClaudeClient({
      apiKey,
      enableCaching: true,
      enableCostTracking: true,
    });
    cachedApiKey = apiKey;
  }
  return cachedClient;
}

function parseMessages(raw: unknown): ClaudeMessage[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const parsed: ClaudeMessage[] = [];
  for (const item of raw.slice(-MAX_MESSAGES)) {
    if (!item || typeof item !== "object") return null;
    const { role, content } = item as { role?: unknown; content?: unknown };
    if (
      (role !== "user" && role !== "assistant") ||
      typeof content !== "string" ||
      content.trim().length === 0
    ) {
      return null;
    }
    parsed.push({ role, content: content.slice(0, MAX_MESSAGE_LENGTH) });
  }
  return parsed;
}

export async function POST(request: NextRequest) {
  try {
    const rateLimitResult = await checkRateLimit(
      claudeAiLimiter,
      getClientId(request),
    );
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a moment and try again." },
        { status: 429, headers: getRateLimitHeaders(rateLimitResult) },
      );
    }

    let body: {
      messages?: unknown;
      templateType?: unknown;
      stream?: unknown;
    };
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request body" },
        { status: 400 },
      );
    }

    const messages = parseMessages(body.messages);
    if (!messages) {
      return NextResponse.json(
        {
          error:
            "Messages array with valid user/assistant entries is required",
        },
        { status: 400 },
      );
    }

    const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        { error: "Claude API key not configured" },
        { status: 500 },
      );
    }

    const claude = getClaudeClient(apiKey);
    const templateType =
      typeof body.templateType === "string" ? body.templateType : undefined;
    const stream = body.stream === true;
    const template = getTemplate(templateType);

    const cachedResponse = await defaultCache.get(messages, template.system);
    if (cachedResponse) {
      return NextResponse.json(
        {
          response: cachedResponse.response,
          usage: cachedResponse.usage,
          cost: cachedResponse.cost,
          cached: true,
          cacheAge: Math.floor((Date.now() - cachedResponse.timestamp) / 1000),
        },
        { headers: getRateLimitHeaders(rateLimitResult) },
      );
    }

    if (stream) {
      const encoder = new TextEncoder();
      const responseStream = new ReadableStream({
        async start(controller) {
          try {
            for await (const chunk of claude.streamMessage({
              messages,
              systemPrompt: template.system,
              maxTokens: 4096,
              enableCache: true,
            })) {
              controller.enqueue(
                encoder.encode(
                  `data: ${JSON.stringify({ content: chunk })}\n\n`,
                ),
              );
            }
            controller.enqueue(encoder.encode("data: [DONE]\n\n"));
            controller.close();
          } catch (error) {
            controller.error(error);
          }
        },
      });

      return new Response(responseStream, {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
          ...getRateLimitHeaders(rateLimitResult),
        },
      });
    }

    const response = await claude.sendMessage({
      messages,
      systemPrompt: template.system,
      maxTokens: 4096,
      enableCache: true,
    });

    await defaultCache.set(
      messages,
      {
        response: response.content,
        usage: {
          inputTokens: response.usage.inputTokens,
          outputTokens: response.usage.outputTokens,
        },
        cost: response.cost.total,
        timestamp: Date.now(),
        model: response.model,
      },
      template.system,
    );

    return NextResponse.json(
      {
        response: response.content,
        usage: response.usage,
        cost: response.cost,
        model: response.model,
        cached: false,
      },
      { headers: getRateLimitHeaders(rateLimitResult) },
    );
  } catch (error) {
    console.error("Claude API error:", error);
    return NextResponse.json(
      { error: "Failed to generate response" },
      { status: 500 },
    );
  }
}

/**
 * GET endpoint for cost statistics (requires ADMIN_STATS_TOKEN bearer auth)
 */
export async function GET(request: NextRequest) {
  const adminToken = process.env.ADMIN_STATS_TOKEN?.trim();
  const authHeader = request.headers.get("authorization");

  if (!adminToken || authHeader !== `Bearer ${adminToken}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
    const stats = apiKey ? getClaudeClient(apiKey).getCostStats() : null;
    const cacheStats = defaultCache.getStats();

    return NextResponse.json({
      costs: stats,
      cache: cacheStats,
      templates: {
        realEstateAgent: realEstateAgentTemplate.estimatedTokens,
        propertySearch: propertySearchTemplate.estimatedTokens,
        homeValuation: homeValuationTemplate.estimatedTokens,
        customerSupport: customerSupportTemplate.estimatedTokens,
      },
    });
  } catch (error) {
    console.error("Stats error:", error);
    return NextResponse.json(
      { error: "Failed to fetch statistics" },
      { status: 500 },
    );
  }
}

function getTemplate(type?: string) {
  switch (type) {
    case "property-search":
      return propertySearchTemplate;
    case "home-valuation":
      return homeValuationTemplate;
    case "customer-support":
      return customerSupportTemplate;
    case "real-estate-agent":
    default:
      return realEstateAgentTemplate;
  }
}
