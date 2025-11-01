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

    const { id } = await context.params;

    const loan = await prisma.loan.findUnique({
      where: { id },
      include: { book: true },
    });

    if (!loan) {
      return NextResponse.json({ error: "Loan not found" }, { status: 404 });
    }

    if (loan.userId !== session.user.id) {
      return NextResponse.json(
        { error: "You can only extend your own loans" },
        { status: 403 }
      );
    }

    if (loan.isExtended) {
      return NextResponse.json(
        { error: "This loan has already been extended" },
        { status: 400 }
      );
    }

    if (loan.status !== "ACTIVE") {
      return NextResponse.json(
        { error: "Only active loans can be extended" },
        { status: 400 }
      );
    }

    const currentDueDate = new Date(loan.dueDate);
    const newDueDate = new Date(currentDueDate);
    newDueDate.setDate(newDueDate.getDate() + 14);

    const updatedLoan = await prisma.loan.update({
      where: { id },
      data: {
        isExtended: true,
        extendedDate: newDueDate,
        dueDate: newDueDate,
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
    });

    return NextResponse.json({ loan: updatedLoan });
  } catch (error) {
    console.error("Error extending loan:", error);
    return NextResponse.json(
      { error: "Failed to extend loan" },
      { status: 500 }
    );
  }
}
