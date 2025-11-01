"use client";

import { BookGridSkeleton } from "@/app/ui/skeletons";
import Navbar from "@/app/ui/navigation/navbar";
import DeleteModal from "@/app/ui/books/delete-book-modal";
import type { Book, User, Genre } from "@/app/lib/definitions";
import Image from "next/image";
import Link from "next/link";
import SearchBar from "@/app/ui/books/searchBar";
import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import WishlistButton from "@/app/ui/books/wishlist-button";
import { PencilSquareIcon, TrashIcon, BookOpenIcon } from "@heroicons/react/24/outline";

export default function Books() {
  const [user, setUser] = useState<User | null>(null);
  const [books, setBooks] = useState<Book[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [bookToDelete, setBookToDelete] = useState<string | null>(null);
  const [wishlistBookIds, setWishlistBookIds] = useState<Set<string>>(new Set());

  const fetchUserData = useCallback(async () => {
    try {
      const response = await fetch("/api/auth/user", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status === 401) {
        setUser(null);
        return;
      }

      if (!response.ok) {
        console.error("Failed to fetch profile:", response.statusText);
        return;
      }

      const data = await response.json();
      setUser(data.user);
    } catch (err) {
      console.error("Error fetching user:", err);
    }
  }, []);

  const fetchWishlist = useCallback(async () => {
    try {
      const response = await fetch("/api/wishlist", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status === 401) {
        setWishlistBookIds(new Set());
        return;
      }

      if (!response.ok) {
        return;
      }

      const data = await response.json();
      const items = data.items || [];
      const bookIds = new Set<string>(
        items
          .map((it: { book?: { id?: string } }) => it.book?.id)
          .filter((id: string | undefined): id is string => !!id)
      );
      setWishlistBookIds(bookIds);
    } catch (err) {
      console.error("Error fetching wishlist:", err);
    }
  }, []);

  const handleDelete = async (bookId: string) => {
    setBookToDelete(bookId);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!bookToDelete) return;

    try {
      const response = await fetch(`/api/books/${bookToDelete}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        alert("Failed to delete book");
        setDeleteModalOpen(false);
        setBookToDelete(null);
        return;
      }

      fetchBooks();
      setDeleteModalOpen(false);
      setBookToDelete(null);
    } catch (err) {
      console.error("Error deleting book:", err);
      alert("Error deleting book");
      setDeleteModalOpen(false);
      setBookToDelete(null);
    }
  };

  const cancelDelete = () => {
    setDeleteModalOpen(false);
    setBookToDelete(null);
  };

  const fetchGenres = useCallback(async () => {
    try {
      const response = await fetch("/api/genres", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok) {
        const data = await response.json();
        setGenres(data.genres || []);
      }
    } catch (err) {
      console.error("Error fetching genres:", err);
    }
  }, []);

  const fetchBooks = useCallback(async (query?: string, page?: number, genreIds?: string) => {
    try {
      setLoading(true);
      let url = "/api/books";
      const params: string[] = [];
      if (query) params.push(`query=${encodeURIComponent(query)}`);
      if (page && page > 1) params.push(`page=${page}`);
      if (genreIds) params.push(`genres=${genreIds}`);
      if (params.length > 0) url += `?${params.join("&")}`;

      const response = await fetch(url, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        setError("Failed to fetch books");
        setLoading(false);
        return;
      }

      const data = await response.json();
      setBooks(data.books || []);
      setTotal(data.total ?? 0);
      setPage(data.page ?? page ?? 1);
      setPageSize(data.pageSize ?? 12);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching books:", err);
      setError("Error loading books");
      setLoading(false);
    }
  }, []);

  const searchParams = useSearchParams();
  const router = useRouter();

  const searchString = searchParams?.toString() ?? "";

  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(12);

  useEffect(() => {
    fetchUserData();
    fetchGenres();
    fetchWishlist();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const params = new URLSearchParams(searchString);
    const query = params.get("query") ?? "";
    const pageParam = Number(params.get("page") ?? "1");
    const genreIds = params.get("genres") ?? "";

    fetchBooks(query || undefined, pageParam, genreIds || undefined);
  }, [searchString]); // eslint-disable-line react-hooks/exhaustive-deps

  function goToPage(newPage: number) {
    const currentPage = Number(searchParams?.get("page") ?? "1");
    if (currentPage === newPage) return;
    
    const params = new URLSearchParams(searchParams?.toString() ?? "");
    if (newPage && newPage > 1) {
      params.set("page", String(newPage));
    } else {
      params.delete("page");
    }
    const newUrl = params.toString() ? `/books?${params.toString()}` : '/books';
    router.replace(newUrl, { scroll: false });
  }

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
            Error Loading Books
          </h1>
          <p>
            Sorry, there was an error loading the books. Please try again later.
          </p>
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
        title="Delete Book"
        message="Are you sure you want to delete this book? This action cannot be undone."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 border-b pb-4">
          Available Books
        </h1>
        <SearchBar placeholder="Search books..." genres={genres} />

        {user?.role === "STAFF" && (
          <Link
            href="/books/new"
            className="inline-block mb-6 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
          >
            Add New Book
          </Link>
        )}
        {user?.role === "STUDENT" && (
          <Link
            href="/my-loans"
            className="inline-block mb-6 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
          >
            My loans
          </Link>
        )}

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
                <div className="mt-1">
                  <WishlistButton 
                    bookId={book.id} 
                    isInWishlist={wishlistBookIds.has(book.id)}
                    onWishlistChange={fetchWishlist}
                  />
                </div>
                {user?.role === "STAFF" && (
                  <div className="flex gap-2 justify-end mb-2">
                    <Link
                      href={`/books/${book.id}/edit`}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                      title="Edit book"
                    >
                      <PencilSquareIcon className="w-5 h-5" />
                    </Link>
                    <button
                      onClick={() => handleDelete(book.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                      title="Delete book"
                    >
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </div>
                )}

                <h2 className="text-2xl font-bold text-gray-900 mb-2 line-clamp-2">
                  {book.title}
                </h2>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {book.description}
                </p>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-sm text-gray-500">
                      Published: {book.firstPublishedYear}
                    </p>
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
                      <span className="ml-2 text-sm text-gray-500">
                        {book.availableCopies}/{book.totalCopies} copies
                      </span>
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
        <div className="mt-8 flex items-center justify-center">
          {total > 0 && (
            <nav className="inline-flex items-center space-x-2" aria-label="Pagination">
              <button
                onClick={() => goToPage(Math.max(1, page - 1))}
                disabled={page <= 1}
                className={`px-4 py-2 rounded-md border font-medium ${page <= 1 ? 'opacity-50 cursor-not-allowed' : 'bg-white hover:bg-gray-100 shadow-sm'}`}
              >
                Prev
              </button>

              {Array.from({ length: Math.max(1, Math.ceil(total / pageSize)) }).map((_, idx) => {
                const p = idx + 1;
                return (
                  <button
                    key={p}
                    onClick={() => goToPage(p)}
                    aria-current={p === page}
                    className={`px-4 py-2 rounded-md border font-medium ${p === page ? 'bg-blue-600 text-white shadow' : 'bg-white hover:bg-gray-100'}`}
                  >
                    {p}
                  </button>
                );
              })}

              <button
                onClick={() => goToPage(Math.min(Math.ceil(total / pageSize), page + 1))}
                disabled={page >= Math.ceil(total / pageSize)}
                className={`px-4 py-2 rounded-md border font-medium ${page >= Math.ceil(total / pageSize) ? 'opacity-50 cursor-not-allowed' : 'bg-white hover:bg-gray-100 shadow-sm'}`}
              >
                Next
              </button>
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
