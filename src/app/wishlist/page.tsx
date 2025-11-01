"use client";

import { useEffect, useState } from "react";
import { BookGridSkeleton } from "@/app/ui/skeletons";
import Navbar from "@/app/ui/navigation/navbar";
import DeleteModal from "@/app/ui/books/delete-book-modal";
import type { Book } from "@/app/lib/definitions";
import Image from "next/image";
import Link from "next/link";
import { TrashIcon, BookOpenIcon } from "@heroicons/react/24/outline";

export default function Wishlist() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [bookToDelete, setBookToDelete] = useState<string | null>(null);


  const fetchWishlist = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/wishlist", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status === 401) {
        setBooks([]);
        setLoading(false);
        return;
      }

      if (!response.ok) {
        setError("Failed to fetch wishlist");
        setLoading(false);
        return;
      }

      const data = await response.json();
      if (Array.isArray(data.items)) {
        const items = data.items.map((it: { book?: Book | null }) => it.book) as Array<Book | null | undefined>;
        setBooks(items.filter((b): b is Book => !!b));
      } else if (Array.isArray(data.books)) {
        setBooks(data.books);
      } else {
        setBooks([]);
      }

      setLoading(false);
    } catch (err) {
      console.error("Error fetching wishlist:", err);
      setError("Error loading wishlist");
      setLoading(false);
    }
  };

  const handleDelete = (bookId: string) => {
    setBookToDelete(bookId);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!bookToDelete) return;

    try {
      const response = await fetch(`/api/wishlist/${bookToDelete}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        alert("Failed to remove item from wishlist");
        setDeleteModalOpen(false);
        setBookToDelete(null);
        return;
      }

      fetchWishlist();
      setDeleteModalOpen(false);
      setBookToDelete(null);
    } catch (err) {
      console.error("Error removing wishlist item:", err);
      alert("Error removing wishlist item");
      setDeleteModalOpen(false);
      setBookToDelete(null);
    }
  };

  const cancelDelete = () => {
    setDeleteModalOpen(false);
    setBookToDelete(null);
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 lg:ml-64">
        <Navbar />
        <div className="p-6">
          <BookGridSkeleton />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 lg:ml-64">
        <Navbar />
        <div className="p-6">
          <h1 className="text-3xl font-bold text-red-600 mb-6">
            Error Loading Wishlist
          </h1>
          <p>Sorry, there was an error loading the wishlist. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 lg:ml-64">
      <Navbar />
      <DeleteModal
        isOpen={deleteModalOpen}
        onClose={cancelDelete}
        onConfirm={confirmDelete}
        title="Remove from Wishlist"
        message="Are you sure you want to remove this book from your wishlist?"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 border-b pb-4">Wishlist</h1>

        {books.length === 0 ? (
          <div className="p-6">
            <p className="text-gray-600">Your wishlist is empty.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map((book: Book) => (
              <div
                key={book.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {book.coverImageUrl ? (
                  <Image
                    src={book.coverImageUrl}
                    alt={book.title}
                    width={400}
                    height={192}
                    className="w-full h-48 object-cover"
                  />
                ) : (
                  <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                    <BookOpenIcon className="w-16 h-16 text-gray-400" />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex gap-2 justify-end mb-2">
                    <button
                      onClick={() => handleDelete(book.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                      title="Remove from wishlist"
                    >
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </div>

                  <h2 className="text-2xl font-bold text-gray-900 mb-2 line-clamp-2">{book.title}</h2>
                  <p className="text-gray-600 mb-4 line-clamp-3">{book.description}</p>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-sm text-gray-500">Published: {book.firstPublishedYear}</p>
                      <div className="mt-2 flex items-center">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            book.availableCopies > 0
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {book.availableCopies > 0 ? "Available" : "Unavailable"}
                        </span>
                        <span className="ml-2 text-sm text-gray-500">{book.availableCopies}/{book.totalCopies} copies</span>
                      </div>
                    </div>
                    <Link
                      href={`/books/${book.id}`}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
