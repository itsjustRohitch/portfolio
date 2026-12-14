import { NextRequest, NextResponse } from "next/server";
import {
  retrieveGroundedResponse,
  type ChatTurn,
} from "@/lib/portfolioKnowledge";

export const runtime = "nodejs";

const MAX_MESSAGE_LENGTH = 400;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 15;
const MAX_TRACKED_IPS = 250;

// Bounded in-memory sliding-window rate limiter per IP (prunes stale entries)
const ipRequests = new Map<string, number[]>();

function pruneStaleIps(now: number): void {
  for (const [key, timestamps] of ipRequests.entries()) {
    const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
    if (recent.length === 0) {
      ipRequests.delete(key);
    } else {
      ipRequests.set(key, recent);
    }
  }
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (ipRequests.size > MAX_TRACKED_IPS) {
    pruneStaleIps(now);
  }
  const timestamps = ipRequests.get(ip) ?? [];
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipRequests.set(ip, recent);
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error:
            "Rate limit reached (15 requests/min). Please wait a moment before asking again.",
        },
        { status: 429, headers: { "Cache-Control": "no-store" } }
      );
    }

    const body = (await req.json()) as {
      message?: unknown;
      history?: unknown;
    };

    if (typeof body.message !== "string") {
      return NextResponse.json(
        { error: "Invalid request: message must be a string." },
        { status: 400 }
      );
    }

    const message = body.message.trim();
    if (!message) {
      return NextResponse.json(
        { error: "Message cannot be empty." },
        { status: 400 }
      );
    }

    if (message.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        {
          error: `Message exceeds the ${MAX_MESSAGE_LENGTH}-character limit.`,
        },
        { status: 400 }
      );
    }

    // Parse last 6 conversation turns (bounded per-turn length to prevent oversized payloads)
    const history: ChatTurn[] = Array.isArray(body.history)
      ? body.history
          .filter(
            (turn): turn is ChatTurn =>
              typeof turn === "object" &&
              turn !== null &&
              (turn.role === "user" || turn.role === "assistant") &&
              typeof turn.content === "string"
          )
          .slice(-6)
          .map((turn) => ({
            role: turn.role,
            content: turn.content.slice(0, MAX_MESSAGE_LENGTH),
          }))
      : [];

    // 100% local, zero-key, <5ms deterministic BM25 grounded retrieval
    const retrieved = retrieveGroundedResponse(message, history);

    return NextResponse.json(
      {
        reply: retrieved.reply,
        mode: "grounded-bm25",
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process chat request." },
      { status: 400 }
    );
  }
}
