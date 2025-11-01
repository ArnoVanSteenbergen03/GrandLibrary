import LoginForm from "@/app/ui/login-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | The Grand Library",
  description: "Sign in to your account to access your wishlist, manage borrowed books, rate books, and explore The Grand Library collection.",
};

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="max-w-md w-full p-4 sm:p-8">
        <LoginForm />
      </div>
    </div>
  );
}
