import Navbar from "@/app/ui/navigation/navbar";
import prisma from "@/app/lib/db";
import { BookGridSkeleton } from "@/app/ui/skeletons";
import NewBookForm from "@/app/ui/books/new-book-form";
import type { Publisher, Author, Genre } from "@/app/lib/definitions";
import { addBook } from "./actions";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add New Book | The Grand Library",
  description: "Add a new book to The Grand Library collection. Select authors, genres, publisher, and enter all relevant book information. Staff members only.",
};

export default async function NewBookPage({
  searchParams,
}: {
  searchParams?: Promise<{ error?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const serverError = resolvedSearchParams?.error ?? undefined;

  try {
    await new Promise((resolve) => setTimeout(resolve, 600));

    const publishers: Publisher[] = await prisma.publisher.findMany({
      orderBy: { name: "asc" },
    });
    const authors: Author[] = await prisma.author.findMany({
      orderBy: { name: "asc" },
    });
    const genres: Genre[] = await prisma.genre.findMany({
      orderBy: { name: "asc" },
    });

    if (!publishers || publishers.length === 0) {
      return (
        <div className="p-6">
          <BookGridSkeleton />
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-50 lg:ml-64">
        <Navbar />

        <div className="max-w-5xl mx-auto px-6 py-8">
          <NewBookForm
            publishers={publishers}
            authors={authors}
            genres={genres}
            action={addBook}
            serverError={serverError}
          />
        </div>
      </div>
    );
  } catch (error) {
    console.error("Error fetching books:", error);
    return (
      <div className="p-6 lg:ml-64">
        <h1 className="text-3xl font-bold text-red-600 mb-6">
          Error Loading Books
        </h1>
        <p>
          Sorry, there was an error loading the books. Please try again later.
        </p>
      </div>
    );
  }
}
