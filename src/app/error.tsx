"use client";

import Link from "next/link";
import type { ErrorPageProps } from "@/app/lib/definitions";

export default function GlobalError({ error, reset }: ErrorPageProps) {
  console.error("Unexpected app error:", error);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="text-center max-w-lg">
        <h1 className="text-4xl font-bold text-red-600 mb-4">Something went wrong</h1>
        <p className="text-sm text-gray-700 mb-4">An unexpected error occurred. You can try to go back or reload the page.</p>
        <div className="flex justify-center gap-3">
          <button onClick={() => reset()} className="px-4 py-2 bg-blue-600 text-white rounded-md">Try again</button>
          <Link href="/books" className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md">View Books</Link>
        </div>
        <details className="mt-6 text-left text-xs text-gray-500">
          <summary className="cursor-pointer">Technical details</summary>
          <pre className="whitespace-pre-wrap mt-2">{String(error?.message)}</pre>
        </details>
      </div>
    </div>
  );
}
