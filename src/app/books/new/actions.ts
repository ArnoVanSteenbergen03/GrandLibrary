"use server";

import prisma from "@/app/lib/db";
import { redirect } from "next/navigation";

export async function addBook(formData: FormData) {
  try {
    const title = formData.get("title")?.toString() ?? "";
    const description = formData.get("description")?.toString() ?? "";
    const pageCount = Number(formData.get("pageCount") ?? 0);
    const firstPublishedYear = Number(
      formData.get("firstPublishedYear") ?? 0
    );
    const ISBNRaw = formData.get("ISBN")?.toString() ?? "";
    const ISBN = ISBNRaw.trim() === "" ? null : ISBNRaw.trim();

    if (ISBN) {
      const existing = await prisma.book.findUnique({ where: { isbn: ISBN } });
      if (existing) {
        const msg = encodeURIComponent(
          "A book with that ISBN already exists. Please use a unique ISBN."
        );
        redirect(`/books/new?error=${msg}`);
      }
    }

    const coverImageUrl = formData.get("coverImageUrl")?.toString() ?? null;
    const totalCopies = Number(formData.get("totalCopies") ?? 1) || 1;
    const availableCopies =
      Number(formData.get("availableCopies") ?? totalCopies) || totalCopies;
    const publisherId = formData.get("publisherId")?.toString() ?? "";
    const authorIds = formData
      .getAll("authorId")
      .map((v) => v.toString())
      .filter(Boolean);
    const genreIds = formData
      .getAll("genreId")
      .map((v) => v.toString())
      .filter(Boolean);

    if (!title) {
      const msg = encodeURIComponent("Title is required.");
      redirect(`/books/new?error=${msg}`);
    }

    const created = await prisma.book.create({
      data: {
        title,
        description,
        pageCount,
        firstPublishedYear,
        isbn: ISBN || undefined,
        coverImageUrl: coverImageUrl || undefined,
        createdAt: new Date(),
        updatedAt: new Date(),
        totalCopies,
        availableCopies,
        publisherId,
      },
    });

    if (authorIds && authorIds.length > 0) {
      try {
        await Promise.all(
          authorIds.map((aid) =>
            prisma.bookAuthor.create({
              data: { bookId: created.id, authorId: aid },
            })
          )
        );
      } catch (err) {
        console.error("Failed to create book-author links:", err);
      }
    }

    if (genreIds && genreIds.length > 0) {
      try {
        await Promise.all(
          genreIds.map((gid) =>
            prisma.bookGenre.create({
              data: { bookId: created.id, genreId: gid },
            })
          )
        );
      } catch (err) {
        console.error("Failed to create book-genre links:", err);
      }
    }

    redirect("/books");
  } catch (err) {
    console.error("Error creating book:", err);
    throw err;
  }
}
