import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import prisma from "@/app/lib/db";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const currentUser = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { role: true },
    });

    if (!currentUser || currentUser.role !== "STAFF") {
      return NextResponse.json(
        { error: "Only staff can mark books as returned" },
        { status: 403 }
      );
    }

    const { id } = await context.params;

    const loan = await prisma.loan.findUnique({
      where: { id },
      include: { book: true },
    });

    if (!loan) {
      return NextResponse.json({ error: "Loan not found" }, { status: 404 });
    }

    if (loan.status === "RETURNED") {
      return NextResponse.json(
        { error: "This book has already been returned" },
        { status: 400 }
      );
    }

    const updatedLoan = await prisma.$transaction(async (tx) => {
      const updated = await tx.loan.update({
        where: { id },
        data: {
          status: "RETURNED",
          returnDate: new Date(),
        },
        include: {
          book: {
            include: {
              authors: {
                include: {
                  author: true,
                },
              },
              genres: {
                include: {
                  genre: true,
                },
              },
            },
          },
          user: true,
        },
      });

      await tx.book.update({
        where: { id: loan.bookId },
        data: {
          availableCopies: {
            increment: 1,
          },
        },
      });

      return updated;
    });

    return NextResponse.json({ loan: updatedLoan });
  } catch (error) {
    console.error("Error returning book:", error);
    return NextResponse.json(
      { error: "Failed to return book" },
      { status: 500 }
    );
  }
}
