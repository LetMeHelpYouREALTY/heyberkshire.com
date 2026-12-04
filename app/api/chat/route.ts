import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import {
  checkRateLimit,
  claudeAiLimiter,
  getClientId,
  getRateLimitHeaders,
} from "@/lib/rate-limit";

const MAX_PROMPT_LENGTH = 2000;
const MAX_CONVERSATION_TURNS = 20;

const SYSTEM_PROMPT =
  "You are a professional real estate assistant for Dr. Jan Duffy, a REALTOR® licensed since 2008 with 35 years in Las Vegas. You specialize in Las Vegas and Henderson real estate. Be concise, warm, helpful, and professional. Mention that users can call or text Dr. Jan Duffy at (702) 500-1955. Never use Fair Housing proxies such as safe neighborhood, good schools, or family-friendly; describe square footage, amenities, school names, and commute times instead.";

function createOpenRouterClient(apiKey: string): OpenAI {
  return new OpenAI({
    apiKey,
    baseURL: "https://openrouter.ai/api/v1",
  });
}

function sanitizeConversation(
  conversation: unknown,
): Array<{ role: "user" | "assistant"; content: string }> {
  if (!Array.isArray(conversation)) return [];
  return conversation
    .filter(
      (entry): entry is { role: "user" | "assistant"; content: string } =>
        Boolean(entry) &&
        typeof entry === "object" &&
        ((entry as { role?: unknown }).role === "user" ||
          (entry as { role?: unknown }).role === "assistant") &&
        typeof (entry as { content?: unknown }).content === "string" &&
        (entry as { content: string }).content.trim().length > 0,
    )
    .slice(-MAX_CONVERSATION_TURNS)
    .map((entry) => ({
      role: entry.role,
      content: entry.content.slice(0, MAX_PROMPT_LENGTH),
    }));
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

    let body: { prompt?: unknown; conversation?: unknown };
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request body" },
        { status: 400 },
      );
    }

    const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 },
      );
    }

    if (prompt.length > MAX_PROMPT_LENGTH) {
      return NextResponse.json(
        { error: `Prompt must be ${MAX_PROMPT_LENGTH} characters or fewer` },
        { status: 400 },
      );
    }

    const apiKey = process.env.OPENROUTER_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        { error: "OpenRouter API key not configured" },
        { status: 500 },
      );
    }

    const openrouter = createOpenRouterClient(apiKey);
    const sanitizedHistory = sanitizeConversation(body.conversation);

    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      { role: "system", content: SYSTEM_PROMPT },
      ...sanitizedHistory,
      { role: "user", content: prompt },
    ];

    const response = await openrouter.chat.completions.create({
      model: "anthropic/claude-3.5-haiku",
      messages,
      temperature: 0.7,
      max_tokens: 500,
    });

    const reply = response.choices?.[0]?.message?.content ?? "";

    return NextResponse.json(
      { reply },
      { headers: getRateLimitHeaders(rateLimitResult) },
    );
  } catch (error) {
    console.error("OpenRouter API error:", error);
    return NextResponse.json(
      { error: "Failed to generate response" },
      { status: 500 },
    );
  }
}
