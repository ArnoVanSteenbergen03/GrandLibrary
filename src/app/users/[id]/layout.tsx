import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "User Profile | The Grand Library",
    description: "View user profile, wishlist, and borrowed books at The Grand Library.",
  };
}

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
