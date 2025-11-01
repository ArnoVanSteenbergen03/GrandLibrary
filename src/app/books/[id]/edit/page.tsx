import Navbar from "@/app/ui/navigation/navbar";
import prisma from "@/app/lib/db";
import NewBookForm from "@/app/ui/books/new-book-form";
import { redirect, notFound } from "next/navigation";
import type { Publisher, Author, Genre } from "@/app/lib/definitions";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = (await params) as { id: string };

  const book = await prisma.book.findUnique({
    where: { id },
    select: { title: true },
  });

  if (!book) {
    return {
      title: "Book Not Found | The Grand Library",
      description: "The requested book could not be found.",
    };
  }

  return {
    title: `Edit: ${book.title} | The Grand Library`,
    description: `Edit and update the details for "${book.title}" in The Grand Library collection.`,
  };
}

export default async function EditBookPage({ params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = (await params) as { id: string };

    const book = await prisma.book.findUnique({
      where: { id },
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
    });

    if (!book) {
      notFound();
    }

    const publishers: Publisher[] = await prisma.publisher.findMany({
      orderBy: { name: "asc" },
    });
    const authors: Author[] = await prisma.author.findMany({
      orderBy: { name: "asc" },
    });
    const genres: Genre[] = await prisma.genre.findMany({
      orderBy: { name: "asc" },
    });

    async function updateBook(formData: FormData) {
      "use server";

      const title = formData.get("title")?.toString() ?? "";
      const description = formData.get("description")?.toString() ?? "";
      const pageCount = Number(formData.get("pageCount") ?? 0);
      const firstPublishedYear = Number(
        formData.get("firstPublishedYear") ?? 0
      );
      const ISBNRaw = formData.get("ISBN")?.toString() ?? "";
      const ISBN = ISBNRaw.trim() === "" ? null : ISBNRaw.trim();

      if (ISBN) {
        const existing = await prisma.book.findUnique({
          where: { isbn: ISBN },
        });
        if (existing && existing.id !== id) {
          throw new Error("A book with this ISBN already exists");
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
        throw new Error("Title is required");
      }

      await prisma.book.update({
        where: { id },
        data: {
          title,
          description,
          pageCount,
          firstPublishedYear,
          isbn: ISBN || null,
          coverImageUrl: coverImageUrl || null,
          updatedAt: new Date(),
          totalCopies,
          availableCopies,
          publisherId,
        },
      });

      await prisma.bookAuthor.deleteMany({ where: { bookId: id } });

      if (authorIds && authorIds.length > 0) {
        try {
          await Promise.all(
            authorIds.map((aid) =>
              prisma.bookAuthor.create({ data: { bookId: id, authorId: aid } })
            )
          );
        } catch (err) {
          console.error("Failed to update book-author links:", err);
        }
      }

      await prisma.bookGenre.deleteMany({ where: { bookId: id } });

      if (genreIds && genreIds.length > 0) {
        try {
          await Promise.all(
            genreIds.map((gid) =>
              prisma.bookGenre.create({ data: { bookId: id, genreId: gid } })
            )
          );
        } catch (err) {
          console.error("Failed to update book-genre links:", err);
        }
      }

      redirect("/books");
    }

    return (
      <div className="min-h-screen bg-gray-50 lg:ml-64">
        <Navbar />

        <div className="max-w-5xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Edit Book</h1>
          <NewBookForm
            publishers={publishers}
            authors={authors}
            genres={genres}
            action={updateBook}
            book={book}
          />
        </div>
      </div>
    );
  } catch (error) {
    console.error("Error fetching book:", error);
    return (
      <div className="min-h-screen bg-gray-50 lg:ml-64">
        <Navbar />
        <div className="p-6">
          <h1 className="text-3xl font-bold text-red-600 mb-6">
            Error Loading Book
          </h1>
          <p>
            Sorry, there was an error loading the book. Please try again later.
          </p>
        </div>
      </div>
    );
  }
}
