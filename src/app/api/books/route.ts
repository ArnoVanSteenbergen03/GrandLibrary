import { NextResponse } from "next/server";
import prisma from "@/app/lib/db";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const q = url.searchParams.get("query") ?? "";
    const page = Number(url.searchParams.get("page") ?? "1");
    const pageSize = Number(url.searchParams.get("pageSize") ?? "12");
    const genreIds = url.searchParams.get("genres")?.split(",").filter(Boolean) ?? [];

    type WhereCondition = {
      OR?: Array<{ title?: { contains: string }; description?: { contains: string } }>;
      genres?: {
        some: {
          genreId: { in: string[] };
        };
      };
    };

    const conditions: WhereCondition[] = [];

    if (q) {
      conditions.push({
        OR: [
          { title: { contains: q } },
          { description: { contains: q } },
        ],
      });
    }

    if (genreIds.length > 0) {
      conditions.push({
        genres: {
          some: {
            genreId: { in: genreIds },
          },
        },
      });
    }

    const where = conditions.length > 0 ? { AND: conditions } : undefined;

    const [books, total] = await Promise.all([
      prisma.book.findMany({
        where,
        orderBy: { title: "asc" },
        skip: (Math.max(1, page) - 1) * pageSize,
        take: pageSize,
      }),
      prisma.book.count({ where }),
    ]);

    return NextResponse.json({ books, total, page, pageSize }, { status: 200 });
  } catch (error) {
    console.error("Error fetching books:", error);
    return NextResponse.json({ error: "Failed to fetch books" }, { status: 500 });
  }
}
