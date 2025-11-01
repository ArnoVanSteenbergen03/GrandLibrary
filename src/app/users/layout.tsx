import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Users | The Grand Library",
  description: "View and manage library users. Access user profiles, check borrowed books, and manage the lending system. Staff members only.",
};

export default function UsersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
