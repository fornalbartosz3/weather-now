import { NextRequest, NextResponse } from "next/server";
import { createGeoAdapter } from "@/lib/adapters";
import { searchCity } from "@/lib/use-cases/search-city";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q");

  if (!q || q.trim().length < 2) {
    return NextResponse.json([]);
  }

  try {
    const adapter = createGeoAdapter();
    const results = await searchCity(q.trim(), adapter);
    return NextResponse.json(results);
  } catch (err) {
    console.error("Geo search error:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
