import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createGeoAdapter } from "@/lib/adapters";
import { searchCity } from "@/lib/use-cases/search-city";

const paramsSchema = z.object({
  q: z.string().min(2),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const { q } = paramsSchema.parse({ q: searchParams.get("q") });
    const adapter = createGeoAdapter();
    const results = await searchCity(q, adapter);
    return NextResponse.json(results);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
