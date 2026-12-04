import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import {
  checkRateLimit,
  claudeAiLimiter,
  getClientId,
  getRateLimitHeaders,
} from "@/lib/rate-limit";

interface PropertyDetailsInput {
  location?: string;
  bedrooms?: string | number;
  bathrooms?: string | number;
  squareFeet?: string | number;
  price?: string | number;
  yearBuilt?: string | number;
  features?: string;
}

function createOpenRouterClient(apiKey: string): OpenAI {
  return new OpenAI({
    apiKey,
    baseURL: "https://openrouter.ai/api/v1",
  });
}

function sanitizeField(value: unknown, fallback: string, maxLen = 200): string {
  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }
  if (typeof value === "string" && value.trim()) {
    return value.trim().slice(0, maxLen);
  }
  return fallback;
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

    let body: { propertyDetails?: unknown };
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request body" },
        { status: 400 },
      );
    }

    if (
      !body.propertyDetails ||
      typeof body.propertyDetails !== "object" ||
      Array.isArray(body.propertyDetails)
    ) {
      return NextResponse.json(
        { error: "Property details are required" },
        { status: 400 },
      );
    }

    const details = body.propertyDetails as PropertyDetailsInput;

    const apiKey = process.env.OPENROUTER_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        { error: "OpenRouter API key not configured" },
        { status: 500 },
      );
    }

    const prompt = `Generate a compelling, Fair-Housing-compliant, SEO-friendly property description for a real estate listing in Las Vegas or Henderson, Nevada.

Property Details:
- Address/Location: ${sanitizeField(details.location, "Not specified")}
- Bedrooms: ${sanitizeField(details.bedrooms, "Not specified", 32)}
- Bathrooms: ${sanitizeField(details.bathrooms, "Not specified", 32)}
- Square Feet: ${sanitizeField(details.squareFeet, "Not specified", 32)}
- Price: ${sanitizeField(details.price, "Not specified", 32)}
- Year Built: ${sanitizeField(details.yearBuilt, "Not specified", 16)}
- Additional Features: ${sanitizeField(details.features, "None specified", 600)}

Requirements:
- Write 2-3 engaging paragraphs (150-250 words)
- Highlight square footage, floor plan, architectural finishes, and amenities
- Include objective location details such as parks, trails, shopping centers, named campuses, and commute corridors
- Never use Fair Housing proxies or protected-class references (no "safe neighborhood", "good schools", "family-friendly", or "established community")
- Keep copy factual, professional, and accurate`;

    const openrouter = createOpenRouterClient(apiKey);
    const response = await openrouter.chat.completions.create({
      model: "anthropic/claude-3.5-haiku",
      messages: [
        {
          role: "system",
          content:
            "You are an expert real estate copywriter specializing in Las Vegas and Henderson, Nevada properties. Write compelling, factual, Fair-Housing-compliant property descriptions that focus on architecture, square footage, amenities, and commute access without using protected-class references or proxies.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.8,
      max_tokens: 400,
    });

    const description = response.choices?.[0]?.message?.content ?? "";

    return NextResponse.json(
      { description },
      { headers: getRateLimitHeaders(rateLimitResult) },
    );
  } catch (error) {
    console.error("OpenRouter API error:", error);
    return NextResponse.json(
      { error: "Failed to generate property description" },
      { status: 500 },
    );
  }
}
