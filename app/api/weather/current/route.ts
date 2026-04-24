import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createWeatherAdapter } from "@/lib/adapters";

const paramsSchema = z.object({
  lat: z.coerce.number(),
  lon: z.coerce.number(),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const { lat, lon } = paramsSchema.parse({
      lat: searchParams.get("lat"),
      lon: searchParams.get("lon"),
    });
    const adapter = createWeatherAdapter();
    const weather = await adapter.getCurrentWeather({ lat, lon });
    return NextResponse.json(weather);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
