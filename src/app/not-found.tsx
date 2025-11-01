import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="text-center max-w-lg">
        <h1 className="text-6xl font-extrabold text-gray-900 mb-4">404</h1>
        <p className="text-xl text-gray-700 mb-6">Sorry — the page you are looking for cannot be found.</p>
        <p className="text-sm text-gray-500 mb-6">It might have been removed, had its name changed, or is temporarily unavailable.</p>
        <div className="flex justify-center gap-3">
          <Link href="/" className="px-4 py-2 bg-blue-600 text-white rounded-md">Home</Link>
          <Link href="/books" className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md">View Books</Link>
        </div>
      </div>
    </div>
  );
}
