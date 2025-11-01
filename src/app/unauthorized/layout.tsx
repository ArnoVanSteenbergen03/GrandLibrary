import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Unauthorized Access | The Grand Library",
  description: "You do not have permission to access this page. This area is restricted to authorized users only.",
};

export default function UnauthorizedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
