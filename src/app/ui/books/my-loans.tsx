"use client";

import { useState, useEffect } from "react";
import type { Loan } from "@/app/lib/definitions";
import Image from "next/image";
import Link from "next/link";
import { BookGridSkeleton } from "@/app/ui/skeletons";
import { BookOpenIcon } from "@heroicons/react/24/outline";

export default function MyLoans() {
  const [loans, setLoans] = useState<(Loan & { isOverdue?: boolean })[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [extending, setExtending] = useState<string | null>(null);

  const fetchLoans = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/loans", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (response.status === 401) {
        setError("Please log in to view your loans");
        setLoading(false);
        return;
      }

      if (!response.ok) {
        setError("Failed to fetch loans");
        setLoading(false);
        return;
      }

      const data = await response.json();
      setLoans(data.loans || []);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching loans:", err);
      setError("Error loading loans");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  const handleExtend = async (loanId: string) => {
    try {
      setExtending(loanId);
      const response = await fetch(`/api/loans/${loanId}/extend`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        const errorData = await response.json();
        alert(errorData.error || "Failed to extend loan");
        setExtending(null);
        return;
      }

      await fetchLoans();
      setExtending(null);
    } catch (err) {
      console.error("Error extending loan:", err);
      alert("Error extending loan");
      setExtending(null);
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <BookGridSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-red-600 mb-6">Error</h1>
        <p className="text-gray-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8 border-b pb-4">
        My Loans
      </h1>

      {loans.length === 0 ? (
        <div className="bg-white rounded-lg shadow-lg p-12 text-center">
          <BookOpenIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            No active loans
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            You don&apos;t have any books borrowed at the moment.
          </p>
          <Link
            href="/books"
            className="mt-4 inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
          >
            Browse Books
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loans.map((loan) => {
            const daysRemaining = calculateDaysRemaining(loan.dueDate);
            const isOverdue = loan.isOverdue || daysRemaining < 0;

            return (
              <div
                key={loan.id}
                className={`bg-white rounded-lg shadow-lg overflow-hidden ${
                  isOverdue ? "border-2 border-red-500" : ""
                }`}
              >
                {loan.book?.coverImageUrl ? (
                  <Image
                    src={loan.book.coverImageUrl}
                    alt={loan.book.title}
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
                  <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {loan.book?.title}
                  </h2>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Borrowed on:</span>
                      <span className="font-medium">
                        {new Date(loan.loanDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Due on:</span>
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
                          ? `OVERDUE (${Math.abs(daysRemaining)} days)`
                          : `${daysRemaining} days remaining`}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      href={`/books/${loan.bookId}`}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors text-center"
                    >
                      View Book
                    </Link>
                    <button
                      onClick={() => handleExtend(loan.id)}
                      disabled={loan.isExtended || extending === loan.id}
                      className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                        loan.isExtended || extending === loan.id
                          ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                          : "bg-green-600 hover:bg-green-700 text-white"
                      }`}
                      title={
                        loan.isExtended
                          ? "Already extended"
                          : "Extend for 2 more weeks"
                      }
                    >
                      {extending === loan.id
                        ? "Extending..."
                        : loan.isExtended
                        ? "Extended"
                        : "Extend"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
