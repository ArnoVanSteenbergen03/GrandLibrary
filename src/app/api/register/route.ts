import { NextResponse } from "next/server";
import prisma from "@/app/lib/db";
import bcrypt from "bcrypt";
import type { UserRole } from "@/app/lib/definitions";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (
      !email.endsWith("@student.arteveldehs.be") &&
      !email.endsWith("@arteveldehs.be")
    ) {
      return NextResponse.json(
        {
          error:
            "Only Artevelde University of Applied Sciences email addresses are allowed",
        },
        { status: 400 }
      );
    }

    let role: UserRole = "STUDENT";

    if (email.endsWith("@student.arteveldehs.be")) {
      role = "STUDENT";
    } else if (email.endsWith("@arteveldehs.be")) {
      role = "STAFF";
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "User with this email already exists" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        hashedPassword,
        role,
      },
    });

    return NextResponse.json(
      { message: "User created successfully", userId: user.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Failed to create user" },
      { status: 500 }
    );
  }
}
