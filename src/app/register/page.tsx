import RegisterForm from "@/app/ui/register-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register | The Grand Library",
  description: "Create your account with an Arteveldehogeschool email address (@student.arteveldehs.be or @arteveldehs.be) to join The Grand Library.",
};

export default function RegisterPage() {
  return (
    <div className="flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="max-w-md w-full p-4 sm:p-8">
        <RegisterForm />
      </div>
    </div>
  );
}
