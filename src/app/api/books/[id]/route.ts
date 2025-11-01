import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import prisma from "@/app/lib/db";

export const dynamic = "force-dynamic";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
): Promise<Response> {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || session.user.role !== "STAFF") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const { id } = (await params) as { id: string };

    await prisma.bookAuthor.deleteMany({ where: { bookId: id } });
    await prisma.bookGenre.deleteMany({ where: { bookId: id } });
    await prisma.rating.deleteMany({ where: { bookId: id } });
    await prisma.wishlistItem.deleteMany({ where: { bookId: id } });
    await prisma.loan.deleteMany({ where: { bookId: id } });

    await prisma.book.delete({ where: { id } });

    return NextResponse.json(
      { message: "Book deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE_BOOK_ERROR:", error);
    return NextResponse.json(
      { error: "Failed to delete book" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
): Promise<Response> {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || session.user.role !== "STAFF") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const { id } = (await params) as { id: string };
  const body = await request.json();

    const updatedBook = await prisma.book.update({
      where: { id },
      data: {
        title: body.title,
        description: body.description,
        pageCount: body.pageCount,
        firstPublishedYear: body.firstPublishedYear,
        isbn: body.isbn || null,
        coverImageUrl: body.coverImageUrl || null,
        totalCopies: body.totalCopies,
        availableCopies: body.availableCopies,
        publisherId: body.publisherId,
        updatedAt: new Date(),
      },
    });

    // support both single id (authorId/genreId) and arrays (authorIds/genreIds)
    const authorIds: string[] =
      body.authorIds && Array.isArray(body.authorIds)
        ? body.authorIds
        : body.authorId
        ? [body.authorId]
        : [];

    const genreIds: string[] =
      body.genreIds && Array.isArray(body.genreIds)
        ? body.genreIds
        : body.genreId
        ? [body.genreId]
        : [];

    if (authorIds.length > 0) {
      await prisma.bookAuthor.deleteMany({ where: { bookId: id } });
      await Promise.all(
        authorIds.map((aid: string) =>
          prisma.bookAuthor.create({ data: { bookId: id, authorId: aid } })
        )
      );
    }

    if (genreIds.length > 0) {
      await prisma.bookGenre.deleteMany({ where: { bookId: id } });
      await Promise.all(
        genreIds.map((gid: string) =>
          prisma.bookGenre.create({ data: { bookId: id, genreId: gid } })
        )
      );
    }

    return NextResponse.json({ book: updatedBook }, { status: 200 });
  } catch (error) {
    console.error("UPDATE_BOOK_ERROR:", error);
    return NextResponse.json(
      { error: "Failed to update book" },
      { status: 500 }
    );
  }
}
