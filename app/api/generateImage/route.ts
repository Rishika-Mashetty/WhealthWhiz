// app/api/generateImage/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
      throw new Error("Missing GEMINI_API_KEY in environment variables");
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0:generateImage?key=" +
        process.env.GEMINI_API_KEY,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: {
            text: prompt,
          },
          // Adjust config if supported
          // e.g., numberOfImages: 1, size: "512x512"
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      console.error("Image API error:", errText);
      return NextResponse.json(
        { error: "Failed to generate image", details: errText },
        { status: 500 }
      );
    }

    const data = await response.json();

    // Check response structure carefully
    const base64 =
      data?.candidates?.[0]?.image?.base64Data ||
      data?.images?.[0]?.base64Data;

    if (!base64) {
      throw new Error("No image returned from API");
    }

    const imageUrl = `data:image/png;base64,${base64}`;

    return NextResponse.json({ imageUrl });
  } catch (err: any) {
    console.error("Image generation error:", err);
    return NextResponse.json(
      { error: "Failed to generate image", details: err.message },
      { status: 500 }
    );
  }
}
