import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Browse Books | The Grand Library",
  description: "Explore our extensive collection of books. Search by title or author, filter by genre, and discover your next great read at The Grand Library.",
};

export default function BooksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
