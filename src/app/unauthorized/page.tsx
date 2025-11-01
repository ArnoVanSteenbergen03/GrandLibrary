import Link from "next/link";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";

const UnauthorizedPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8">
        <div className="bg-white shadow-lg rounded-lg px-8 py-12 text-center">
          <div className="mb-6">
            <ExclamationTriangleIcon className="mx-auto h-16 w-16 text-red-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Unauthorized Access
          </h1>
          <p className="text-gray-600 mb-8">
            You do not have permission to view this page. This area is
            restricted to staff members only.
          </p>
          <Link
            href="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md transition duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Go Back Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UnauthorizedPage;
