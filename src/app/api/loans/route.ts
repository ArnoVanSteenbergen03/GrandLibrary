import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import prisma from "@/app/lib/db";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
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
        { error: "Only staff can lend books" },
        { status: 403 }
      );
    }

    const { userId, bookId, dueDate } = await request.json();

    if (!userId || !bookId || !dueDate) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const book = await prisma.book.findUnique({
      where: { id: bookId },
      select: { availableCopies: true, title: true },
    });

    if (!book) {
      return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }

    if (book.availableCopies <= 0) {
      return NextResponse.json(
        { error: "No available copies of this book" },
        { status: 400 }
      );
    }

    const loan = await prisma.$transaction(async (tx) => {
      const newLoan = await tx.loan.create({
        data: {
          userId,
          bookId,
          dueDate: new Date(dueDate),
          status: "ACTIVE",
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
        where: { id: bookId },
        data: {
          availableCopies: {
            decrement: 1,
          },
        },
      });

      return newLoan;
    });

    return NextResponse.json({ loan }, { status: 201 });
  } catch (error) {
    console.error("Error creating loan:", error);
    return NextResponse.json(
      { error: "Failed to create loan" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const currentUser = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { role: true, id: true },
    });

    if (!currentUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const { searchParams } = new URL(request.url);
    const userIdParam = searchParams.get("userId");

    let loans;

    if (currentUser.role === "STAFF") {
      loans = await prisma.loan.findMany({
        where: userIdParam
          ? { userId: userIdParam, status: { in: ["ACTIVE", "OVERDUE"] as const } }
          : { status: { in: ["ACTIVE", "OVERDUE"] as const } },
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
        orderBy: {
          loanDate: "desc",
        },
      });
    } else {
      loans = await prisma.loan.findMany({
        where: {
          userId: currentUser.id,
          status: { in: ["ACTIVE", "OVERDUE"] },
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
        },
        orderBy: {
          loanDate: "desc",
        },
      });
    }

    const now = new Date();
    const loansWithStatus = loans.map((loan) => {
      const isOverdue = now > new Date(loan.dueDate) && loan.status === "ACTIVE";
      return {
        ...loan,
        isOverdue,
      };
    });

    return NextResponse.json({ loans: loansWithStatus });
  } catch (error) {
    console.error("Error fetching loans:", error);
    return NextResponse.json(
      { error: "Failed to fetch loans" },
      { status: 500 }
    );
  }
}
