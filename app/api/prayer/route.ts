import { NextResponse } from "next/server";
import { prayers, type PrayerEmotion } from "@/data/prayers";

type PrayerResponse = {
  prayer: string;
  verse: string;
  reference: string;
  encouragement: string;
};

const allowedEmotions = new Set<PrayerEmotion>(prayers.map((entry) => entry.emotion));

function fallbackPrayer(emotion: PrayerEmotion): PrayerResponse {
  const selected = prayers.find((entry) => entry.emotion === emotion) ?? prayers[0];

  return {
    prayer: selected.prayer,
    verse: selected.verse,
    reference: selected.reference,
    encouragement: selected.encouragement,
  };
}

function extractJson(text: string): PrayerResponse | null {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) return null;

  try {
    const parsed = JSON.parse(match[0]) as Partial<PrayerResponse>;
    if (
      typeof parsed.prayer === "string" &&
      typeof parsed.verse === "string" &&
      typeof parsed.reference === "string" &&
      typeof parsed.encouragement === "string"
    ) {
      return {
        prayer: parsed.prayer,
        verse: parsed.verse,
        reference: parsed.reference,
        encouragement: parsed.encouragement,
      };
    }
  } catch {
    return null;
  }

  return null;
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { emotion?: string } | null;
  const emotion = body?.emotion;

  if (!emotion || !allowedEmotions.has(emotion as PrayerEmotion)) {
    return NextResponse.json({ error: "Choose a supported prayer topic." }, { status: 400 });
  }

  const typedEmotion = emotion as PrayerEmotion;
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json({
      source: "local",
      ...fallbackPrayer(typedEmotion),
    });
  }

  const selected = prayers.find((entry) => entry.emotion === typedEmotion);
  const label = selected?.label ?? typedEmotion;

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
        input: [
          {
            role: "developer",
            content:
              "You write warm, concise Christian devotional content. Return only valid JSON with keys prayer, verse, reference, and encouragement. Use a short Bible verse and reference. Keep the prayer under 55 words and encouragement under 45 words.",
          },
          {
            role: "user",
            content: `Create a Scripture-rooted prayer for someone carrying ${label.toLowerCase()}.`,
          },
        ],
        max_output_tokens: 260,
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("OpenAI API request failed", response.status, detail);
      return NextResponse.json({ error: "OpenAI could not generate a prayer right now." }, { status: 502 });
    }

    const data = (await response.json()) as { output_text?: string };
    const generated = extractJson(data.output_text ?? "");

    if (!generated) {
      return NextResponse.json({
        source: "local",
        ...fallbackPrayer(typedEmotion),
      });
    }

    return NextResponse.json({
      source: "openai",
      ...generated,
    });
  } catch (error) {
    console.error("OpenAI API request error", error);
    return NextResponse.json({ error: "OpenAI is not reachable right now." }, { status: 502 });
  }
}
