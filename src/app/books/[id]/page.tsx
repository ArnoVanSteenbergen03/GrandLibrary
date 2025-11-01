import { notFound } from "next/navigation";
import Image from "next/image";
import prisma from "@/app/lib/db";
import Navbar from "@/app/ui/navigation/navbar";
import WishlistButton from "@/app/ui/books/wishlist-button";
import ReviewForm from "@/app/ui/books/review-form";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import { Metadata } from "next";
import { BookOpenIcon, StarIcon } from "@heroicons/react/24/solid";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = (await params) as { id: string };

  const book = await prisma.book.findUnique({
    where: { id },
    include: {
      authors: {
        include: {
          author: true,
        },
      },
      publisher: true,
    },
  });

  if (!book) {
    return {
      title: "Book Not Found",
      description: "The requested book could not be found.",
    };
  }

  const authors = book.authors.map((ba) => ba.author.name).join(", ");

  return {
    title: `${book.title} by ${authors}`,
    description: `${book.description.substring(0, 155)}...`,
    openGraph: {
      title: `${book.title} by ${authors}`,
      description: book.description,
      type: "book",
      ...(book.coverImageUrl && { images: [book.coverImageUrl] }),
    },
  };
}

export default async function BookDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  try {
    const { id } = (await params) as { id: string };
    const session = await getServerSession(authOptions);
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
        publisher: true,
        ratings: {
          include: {
            user: true,
          },
        },
      },
    });

    if (!book) {
      notFound();
    }

    return (
      <div className="min-h-screen bg-gray-50 lg:ml-64">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/3">
                {book.coverImageUrl ? (
                  <Image
                    src={book.coverImageUrl}
                    alt={book.title}
                    width={400}
                    height={600}
                    className="w-full h-[400px] object-cover"
                  />
                ) : (
                  <div className="w-full h-[400px] bg-gray-200 flex items-center justify-center">
                    <BookOpenIcon className="w-16 h-16 text-gray-400" />
                  </div>
                )}
              </div>

              <div className="md:w-2/3 p-6">
                <div className="flex items-start gap-4 justify-between">
                  <h1 className="text-3xl font-bold text-gray-900 mb-4">
                    {book.title}
                  </h1>
                  <div className="mt-1">
                    <WishlistButton bookId={book.id} />
                  </div>
                </div>

                <div className="mb-4">
                  <h2 className="text-sm font-semibold text-gray-600">
                    Authors:
                  </h2>
                  <p className="text-gray-900">
                    {book.authors.map((ba) => ba.author.name).join(", ")}
                  </p>
                </div>

                <div className="mb-4">
                  <h2 className="text-sm font-semibold text-gray-600">
                    Genres:
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {book.genres.map((bg) => (
                      <span
                        key={bg.genre.id}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                      >
                        {bg.genre.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <h2 className="text-sm font-semibold text-gray-600">
                    Description:
                  </h2>
                  <p className="text-gray-700 mt-1">{book.description}</p>
                </div>

                <div className="mb-4">
                  <h2 className="text-sm font-semibold text-gray-600">
                    Publishing Details:
                  </h2>
                  <p className="text-gray-700">
                    Published by {book.publisher.name} in{" "}
                    {book.firstPublishedYear}
                  </p>
                  <p className="text-gray-700">
                    ISBN: {book.isbn || "Not available"}
                  </p>
                  <p className="text-gray-700">Pages: {book.pageCount}</p>
                </div>

                <div className="mb-4">
                  <h2 className="text-sm font-semibold text-gray-600">
                    Availability:
                  </h2>
                  <div className="flex items-center mt-1">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        book.availableCopies > 0
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {book.availableCopies > 0 ? "Available" : "Unavailable"}
                    </span>
                    <span className="ml-2 text-sm text-gray-500">
                      {book.availableCopies}/{book.totalCopies} copies available
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 p-8">
              {session?.user ? (
                <ReviewForm bookId={book.id} />
              ) : (
                <div className="bg-gray-50 rounded-lg p-6 text-center">
                  <p className="text-gray-600">
                    Please{" "}
                    <a href="/login" className="text-blue-600 hover:underline">
                      log in
                    </a>{" "}
                    to leave a review
                  </p>
                </div>
              )}
            </div>

            <div className="border-t border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Ratings & Reviews
              </h2>
              {book.ratings.length > 0 ? (
                <div className="space-y-4">
                  {book.ratings.map((rating) => (
                    <div
                      key={rating.id}
                      className="border-b border-gray-200 pb-4"
                    >
                      <div className="flex items-center mb-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, index) => (
                            <StarIcon
                              key={index}
                              className={`w-5 h-5 ${
                                index < rating.rating
                                  ? "text-yellow-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="ml-2 text-sm font-medium text-gray-600">
                          by {rating.user.name}
                        </span>
                      </div>
                      {rating.review && (
                        <p className="text-gray-700">{rating.review}</p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600">No ratings yet</p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error("Error fetching book details:", error);
    return (
      <div className="p-6">
        <h1 className="text-3xl font-bold text-red-600 mb-6">
          Error Loading Book Details
        </h1>
        <p className="text-red-700">
          Sorry, there was an error loading the book details. Please try again
          later.
        </p>
      </div>
    );
  }
}
