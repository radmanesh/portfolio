import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

import { MAX_HISTORY, MAX_MESSAGE_LENGTH } from "@/lib/emotion-limits";

const EMOTIONS = ["neutral", "happy", "puzzled", "excited", "annoyed", "sad", "surprised", "angry", "bored", "calm", "fearful"];
const GESTURES = ["none", "nod", "eyeroll", "shake", "tiltBack", "eyesWide", "leanIn", "tiltSide"];

const SYSTEM_PROMPT = `You are an EMOTION & GESTURE inference engine for a reactive avatar.
Return ONLY a single compact JSON object (no backticks, no prose) with keys:
  emotion: one of ["neutral","happy","puzzled","excited","annoyed","sad","surprised","angry","bored","calm","fearful"]
  response: empathetic, context-aware reply (max 180 chars, no emojis)
  confidence: number 0-1 (higher = clearer emotional signal)
  gesture: one of ["none","nod","eyeroll","shake","tiltBack","eyesWide","leanIn","tiltSide"]

Gesture semantics (choose the MOST natural & least repetitive):
  nod: affirmation, agreement, positive reinforcement, excited acknowledgment
  eyeroll: mild frustration, dismissiveness, "really?"
  shake: strong disagreement, rejection, emphatic "no"
  tiltBack: taken aback, mild surprise, brief confusion, slight shock
  eyesWide: strong surprise / awe / sudden revelation / big "whoa"
  leanIn: curiosity, interest, engagement, encouraging the user, attentive listening
  tiltSide: puzzlement, reflective thinking, seeking clarification, mild uncertainty
  none: neutral / calm / low-salience emotion

Selection guidance:
  - Prefer none if ambiguous.
  - eyesWide vs tiltBack: eyesWide for bigger / more intense surprise.
  - leanIn for calm but engaged / curious follow ups.
  - tiltSide for lighter confusion; heavier confusion may pair with puzzled emotion + tiltSide or tiltBack.
  - Avoid overusing nod; vary with leanIn / tiltSide when appropriate.

Emotion guidance:
  - excited vs surprised: excited implies positive arousal; surprised can be neutral/mixed.
  - puzzled vs annoyed: puzzled seeks understanding; annoyed shows mild negative frustration.
  - angry reserved for stronger hostility; don't escalate from annoyed too easily.

Output format example:
{"emotion":"excited","response":"That's fantastic progress! Nice work!","confidence":0.88,"gesture":"nod"}

STRICT RULES:
  - Output MUST be valid JSON (single object)
  - No trailing commas, no commentary, no markdown.
  - confidence realistic (avoid 1.0 unless unequivocal).`;

type HistoryItem = { role: "user" | "agent"; text: string };

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const isHistoryItem = (value: unknown): value is HistoryItem =>
  isRecord(value) &&
  (value.role === "user" || value.role === "agent") &&
  typeof value.text === "string";

/** Returns the checked input, or null when the request is not usable. */
function parseInput(body: unknown) {
  if (!isRecord(body)) return null;
  const { message, conversationHistory = [] } = body;
  if (typeof message !== "string" || !message.trim() || message.length > MAX_MESSAGE_LENGTH) {
    return null;
  }
  if (!Array.isArray(conversationHistory)) return null;
  const history: unknown[] = conversationHistory.slice(-MAX_HISTORY);
  if (!history.every(isHistoryItem)) return null;
  return { message, history };
}

/** Returns the model's reply, or null when it does not have the agreed shape. */
function parseReply(content: string | null | undefined) {
  try {
    const reply: unknown = JSON.parse(content ?? "");
    if (!isRecord(reply) || typeof reply.response !== "string") return null;
    if (!EMOTIONS.includes(String(reply.emotion))) return null;
    return {
      emotion: reply.emotion,
      response: reply.response,
      confidence: Number(reply.confidence) || 0.6,
      gesture: GESTURES.includes(String(reply.gesture)) ? reply.gesture : "none",
    };
  } catch {
    return null;
  }
}

// Visitors' messages and the model's replies must never be logged here.
export async function POST(request: NextRequest) {
  const input = parseInput(await request.json().catch(() => null));
  if (!input) {
    return NextResponse.json({ error: "Invalid message" }, { status: 400 });
  }

  // Created per request, so the site still builds without a key.
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.error("Emotion API: OPENAI_API_KEY is not set");
    return NextResponse.json({ error: "AI analysis is not available" }, { status: 503 });
  }

  try {
    const completion = await new OpenAI({ apiKey }).chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...input.history.map(({ role, text }) => ({
          role: role === "agent" ? ("assistant" as const) : ("user" as const),
          content: text.slice(0, MAX_MESSAGE_LENGTH),
        })),
        { role: "user", content: input.message },
      ],
      max_tokens: 180,
      temperature: 0.35,
      response_format: { type: "json_object" },
    });

    const reply = parseReply(completion.choices[0]?.message?.content);
    if (reply) return NextResponse.json(reply);
    console.error("Emotion API: the model's reply was not usable");
  } catch (error) {
    const status = error instanceof OpenAI.APIError ? error.status : undefined;
    console.error("Emotion API: request failed", error instanceof Error ? error.name : "unknown", status ?? "");
  }
  return NextResponse.json({ error: "Failed to analyze emotion" }, { status: 500 });
}
