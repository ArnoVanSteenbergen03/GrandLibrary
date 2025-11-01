"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/app/ui/navigation/navbar";
import type { User, Book, Loan } from "@/app/lib/definitions";
import { BookGridSkeleton } from "@/app/ui/skeletons";
import Image from "next/image";
import Link from "next/link";
import { BookOpenIcon, TagIcon } from "@heroicons/react/24/outline";

export default function UserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [wishlistBooks, setWishlistBooks] = useState<Book[]>([]);
  const [loans, setLoans] = useState<(Loan & { isOverdue?: boolean })[]>([]);
  const [availableBooks, setAvailableBooks] = useState<Book[]>([]);
  const [selectedBook, setSelectedBook] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [lending, setLending] = useState(false);
  const [returning, setReturning] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchParams = async () => {
      const resolvedParams = await params;
      setUserId(resolvedParams.id);
    };
    fetchParams();
  }, [params]);

  useEffect(() => {
    if (!userId) return;

    const fetchUserDetails = async () => {
      try {
        setLoading(true);

        const userResponse = await fetch(`/api/users/${userId}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        if (userResponse.status === 403) {
          setError("You don't have permission to view this page");
          setLoading(false);
          return;
        }

        if (!userResponse.ok) {
          setError("Failed to fetch user details");
          setLoading(false);
          return;
        }

        const userData = await userResponse.json();
        setUser(userData.user);
        setWishlistBooks(userData.wishlistBooks || []);

        const loansResponse = await fetch(`/api/loans?userId=${userId}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        if (loansResponse.ok) {
          const loansData = await loansResponse.json();
          setLoans(loansData.loans || []);
        }

        const booksResponse = await fetch("/api/books", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        if (booksResponse.ok) {
          const booksData = await booksResponse.json();
          const available = (booksData.books || []).filter(
            (book: Book) => book.availableCopies > 0
          );
          setAvailableBooks(available);
        }

        setLoading(false);
      } catch (err) {
        console.error("Error fetching user details:", err);
        setError("Error loading user details");
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [userId]);

  const handleLendBook = async () => {
    if (!selectedBook || !userId) return;

    try {
      setLending(true);

      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 14);

      const response = await fetch("/api/loans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          bookId: selectedBook,
          dueDate: dueDate.toISOString(),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        alert(errorData.error || "Failed to lend book");
        setLending(false);
        return;
      }

      setSelectedBook("");
      window.location.reload();
    } catch (err) {
      console.error("Error lending book:", err);
      alert("Error lending book");
      setLending(false);
    }
  };

  const handleReturnBook = async (loanId: string) => {
    try {
      setReturning(loanId);

      const response = await fetch(`/api/loans/${loanId}/return`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        const errorData = await response.json();
        alert(errorData.error || "Failed to return book");
        setReturning(null);
        return;
      }

      window.location.reload();
    } catch (err) {
      console.error("Error returning book:", err);
      alert("Error returning book");
      setReturning(null);
    }
  };

  const calculateDaysRemaining = (dueDate: Date): number => {
    const now = new Date();
    const due = new Date(dueDate);
    const diff = due.getTime() - now.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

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

  if (error || !user) {
    return (
      <div className="min-h-screen bg-gray-50 lg:ml-64">
        <Navbar />
        <div className="p-6">
          <h1 className="text-3xl font-bold text-red-600 mb-6">Error</h1>
          <p className="text-gray-600">{error || "User not found"}</p>
          <button
            onClick={() => router.push("/students")}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Back to Users
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 lg:ml-64">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
          <div className="p-8">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <div className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-3xl font-bold">
                  {user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()}
                </div>
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {user.name}
                </h1>
                <p className="text-gray-600 mb-2">{user.email}</p>
                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full ${
                      user.role === "STAFF"
                        ? "bg-purple-100 text-purple-800"
                        : "bg-green-100 text-green-800"
                    }`}
                  >
                    {user.role}
                  </span>
                  <span className="text-sm text-gray-500">
                    Joined {new Date(user.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <button
                onClick={() => router.push("/students")}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
              >
                Back to Users
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">
              Wishlist ({wishlistBooks.length})
            </h2>
          </div>

          {wishlistBooks.length > 0 ? (
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {wishlistBooks.map((book) => (
                  <Link
                    key={book.id}
                    href={`/books/${book.id}`}
                    className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-200 overflow-hidden"
                  >
                    {book.coverImageUrl ? (
                      <Image
                        src={book.coverImageUrl}
                        alt={book.title}
                        width={300}
                        height={400}
                        className="w-full h-48 object-cover"
                      />
                    ) : (
                      <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                        <BookOpenIcon className="w-12 h-12 text-gray-400" />
                      </div>
                    )}
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                        {book.title}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                        {book.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            book.availableCopies > 0
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {book.availableCopies > 0
                            ? "Available"
                            : "Unavailable"}
                        </span>
                        <span className="text-xs text-gray-500">
                          {book.pageCount} pages
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-12 text-center">
              <TagIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                No books in wishlist
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                This user hasn&apos;t added any books to their wishlist yet.
              </p>
            </div>
          )}
        </div>

        {user.role === "STUDENT" && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden mt-8">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Lend a Book</h2>
            </div>
            <div className="p-6">
              <div className="flex gap-4 items-end">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Book
                  </label>
                  <select
                    value={selectedBook}
                    onChange={(e) => setSelectedBook(e.target.value)}
                    className="w-full border text-gray-900 bg-white border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Choose a book...</option>
                    {availableBooks.map((book) => (
                      <option key={book.id} value={book.id}>
                        {book.title} ({book.availableCopies} available)
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  onClick={handleLendBook}
                  disabled={!selectedBook || lending}
                  className={`px-6 py-2 rounded-md font-medium transition-colors ${
                    !selectedBook || lending
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700 text-white"
                  }`}
                >
                  {lending ? "Lending..." : "Lend Book"}
                </button>
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Loan period: 14 days (extendable once by student)
              </p>
            </div>
          </div>
        )}

        {user.role === "STUDENT" && loans.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden mt-8">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">
                Active Loans ({loans.length})
              </h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loans.map((loan) => {
                  const daysRemaining = calculateDaysRemaining(loan.dueDate);
                  const isOverdue = loan.isOverdue || daysRemaining < 0;

                  return (
                    <div
                      key={loan.id}
                      className={`bg-white rounded-lg shadow border-2 overflow-hidden ${
                        isOverdue ? "border-red-500" : "border-gray-200"
                      }`}
                    >
                      {loan.book?.coverImageUrl ? (
                        <Image
                          src={loan.book.coverImageUrl}
                          alt={loan.book.title}
                          width={400}
                          height={192}
                          className="w-full h-40 object-cover"
                        />
                      ) : (
                        <div className="w-full h-40 bg-gray-200 flex items-center justify-center">
                          <BookOpenIcon className="w-12 h-12 text-gray-400" />
                        </div>
                      )}
                      <div className="p-4">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">
                          {loan.book?.title}
                        </h3>
                        <div className="space-y-2 mb-4">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Borrowed:</span>
                            <span className="font-medium">
                              {new Date(loan.loanDate).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Due:</span>
                            <span
                              className={`font-medium ${
                                isOverdue ? "text-red-600" : "text-gray-900"
                              }`}
                            >
                              {new Date(loan.dueDate).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Status:</span>
                            <span
                              className={`font-semibold ${
                                isOverdue
                                  ? "text-red-600"
                                  : daysRemaining <= 3
                                  ? "text-yellow-600"
                                  : "text-green-600"
                              }`}
                            >
                              {isOverdue
                                ? `OVERDUE`
                                : `${daysRemaining} days left`}
                            </span>
                          </div>
                          {loan.isExtended && (
                            <div className="text-xs text-gray-500 italic">
                              Extended once
                            </div>
                          )}
                        </div>
                        <button
                          onClick={() => handleReturnBook(loan.id)}
                          disabled={returning === loan.id}
                          className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                        >
                          {returning === loan.id
                            ? "Returning..."
                            : "Mark as Returned"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
 