import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Wishlist | The Grand Library",
  description: "View and manage your wishlist. Keep track of books you want to read and easily add them to your collection at The Grand Library.",
};

export default function WishlistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
