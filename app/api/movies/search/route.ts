import { NextResponse } from "next/server";

const ERA_RANGES: Record<string, [string, string]> = {
  "2020s": ["2020-01-01", "2029-12-31"],
  "2010s": ["2010-01-01", "2019-12-31"],
  "2000s": ["2000-01-01", "2009-12-31"],
  "1990s": ["1990-01-01", "1999-12-31"],
  classic: ["1900-01-01", "1989-12-31"],
};

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const page = Math.max(1, Math.min(500, Number(searchParams.get("page") || "1")));
  const type = searchParams.get("type") || "all"; // "all" | "movie" | "tv"
  const q = searchParams.get("q")?.trim() || "";
  const era = searchParams.get("era") || "all";

  const token = process.env.TMDB_READ_TOKEN;
  if (!token) {
    return NextResponse.json({ error: "Missing TMDB_READ_TOKEN in .env.local" }, { status: 500 });
  }

  let endpoint: string;
  if (q) {
    const media = type === "movie" ? "movie" : type === "tv" ? "tv" : "multi";
    endpoint = `https://api.themoviedb.org/3/search/${media}?query=${encodeURIComponent(q)}&page=${page}&include_adult=false`;
  } else if (type === "movie") {
    const range = ERA_RANGES[era];
    const dateFilter = range
      ? `&primary_release_date.gte=${range[0]}&primary_release_date.lte=${range[1]}`
      : "";
    endpoint = `https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&page=${page}&include_adult=false${dateFilter}`;
  } else if (type === "tv") {
    const range = ERA_RANGES[era];
    const dateFilter = range
      ? `&first_air_date.gte=${range[0]}&first_air_date.lte=${range[1]}`
      : "";
    endpoint = `https://api.themoviedb.org/3/discover/tv?sort_by=popularity.desc&page=${page}&include_adult=false${dateFilter}`;
  } else {
    endpoint = `https://api.themoviedb.org/3/trending/all/week?page=${page}`;
  }

  const res = await fetch(endpoint, {
    headers: {
      Authorization: `Bearer ${token}`,
      accept: "application/json",
    },
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    const details = await res.text().catch(() => "");
    return NextResponse.json(
      { error: `TMDB ${res.status}: ${details.slice(0, 140)}` },
      { status: 502 }
    );
  }

  const data = await res.json();
  const inferredType = type === "movie" || type === "tv" ? type : undefined;

  const results = (data.results ?? [])
    .map((r: Record<string, unknown>) => ({
      ...r,
      media_type: (r.media_type as string | undefined) ?? inferredType,
    }))
    .filter((r: { media_type?: string }) => r.media_type === "movie" || r.media_type === "tv");

  return NextResponse.json({
    results,
    page: data.page ?? page,
    totalPages: Math.min(500, data.total_pages ?? 1),
  });
}