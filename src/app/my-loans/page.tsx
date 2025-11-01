import Navbar from "@/app/ui/navigation/navbar";
import MyLoans from "@/app/ui/books/my-loans";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Loans | The Grand Library",
  description: "View and manage your borrowed books, check due dates, extend loans, and keep track of your reading history at The Grand Library.",
};

export default function MyLoansPage() {
  return (
    <div className="min-h-screen bg-gray-50 lg:ml-64">
      <Navbar />
      <MyLoans />
    </div>
  );
}
