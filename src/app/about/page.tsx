import Navbar from "../ui/navigation/navbar";
import Link from "next/link";
import { Metadata } from "next";
import {
  BookOpenIcon,
  CodeBracketIcon,
  UserCircleIcon,
  AcademicCapIcon,
  RocketLaunchIcon,
} from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  title: "About | The Grand Library",
  description:
    "Learn more about The Grand Library project and its creator. This digital library system was built for Arteveldehogeschool using Next.js, TypeScript, and Prisma.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 lg:ml-64">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-blue-100 rounded-full">
              <BookOpenIcon className="h-16 w-16 text-blue-600" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            About The Grand Library
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A modern digital library management system built on Next.js,
            TypeScript and a Prisma database.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <div className="flex items-center mb-6">
            <RocketLaunchIcon className="h-8 w-8 text-blue-600 mr-3" />
            <h2 className="text-3xl font-bold text-gray-900">The Project</h2>
          </div>
          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="mb-4">
              The Grand Library is a digital library management system where
              users can lend books and add them to their wishlist. This project
              was developed as part of my exam project for the Programming 5
              course at <strong>Arteveldehogeschool</strong>, showcasing modern
              web development practices and full-stack capabilities within
              Next.js.
            </p>
            <p className="mb-4">
              The system provides a seamless experience for both students and
              staff members, enabling users to browse an extensive catalog of
              books, manage their personal wishlists, borrow books, and leave
              reviews. Staff members have additional privileges to manage the
              library&apos;s inventory, track loans, and maintain the
              collection.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Key Features
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Advanced book search with filters</li>
                <li>• Personal wishlist management</li>
                <li>• Loan tracking</li>
                <li>• Book ratings and reviews</li>
                <li>• Role-based access control (Student/Staff/Guest)</li>
                <li>• Responsive design for all devices</li>
              </ul>
            </div>
            <div className="border-l-4 border-green-600 pl-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Technical Highlights
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Server-side rendering with Next.js 15</li>
                <li>• Type-safe development with TypeScript</li>
                <li>• Database management with Prisma ORM</li>
                <li>• Secure authentication with NextAuth.js</li>
                <li>• Modern UI with Tailwind CSS</li>
                <li>• RESTful API architecture</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg shadow-lg p-8 mb-12 text-white">
          <div className="flex items-center mb-6">
            <CodeBracketIcon className="h-8 w-8 mr-3" />
            <h2 className="text-3xl font-bold">Technology Stack</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold mb-3">Frontend</h3>
              <ul className="space-y-2">
                <li>• Next.js 15 (App Router)</li>
                <li>• React</li>
                <li>• TypeScript</li>
                <li>• Tailwind CSS</li>
                <li>• Heroicons</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">Backend</h3>
              <ul className="space-y-2">
                <li>• Next.js API Routes</li>
                <li>• Prisma ORM</li>
                <li>• SQLite Database</li>
                <li>• NextAuth.js</li>
                <li>• bcrypt</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center mb-6">
            <UserCircleIcon className="h-8 w-8 text-blue-600 mr-3" />
            <h2 className="text-3xl font-bold text-gray-900">About Me</h2>
          </div>
          <div className="md:flex gap-8">
            <div className="md:w-1/3 mb-6 md:mb-0">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg p-8 text-white text-center">
                <div className="w-32 h-32 mx-auto mb-4 bg-white rounded-full flex items-center justify-center">
                  <span className="text-4xl font-bold text-blue-600">AVS</span>
                </div>
                <h3 className="text-2xl font-bold mb-2">
                  Arno Van Steenbergen
                </h3>
                <p className="text-blue-100">Junior Full-Stack Developer</p>
                <div className="mt-4 flex items-center justify-center">
                  <AcademicCapIcon className="h-5 w-5 mr-2" />
                  <span>Arteveldehogeschool</span>
                </div>
              </div>
            </div>
            <div className="md:w-2/3 text-gray-700">
              <p className="mb-4">
                Hello! I&apos;m Arno, a junior developer currently studying at
                Arteveldehogeschool. I created The Grand Library as my final
                project for the Programming 5 course, learning to work with
                Next.js and Prisma.
              </p>
              <p className="mb-4">
                I was excited to start working with Next.js once I learned what
                I could do with it. The ability to created a full router with
                just using files and folders fascinated me. This project allowed
                me to dive deep into full-stack development, and the
                capabilities of Next.js.
              </p>
              <p className="mb-6">
                Through this project, I learned how to know the difference
                between server and client-side code, the importance of data
                modeling with Prisma, and best practices for building scalable
                web applications.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-12 p-8 bg-gradient-to-r from-gray-800 to-gray-900 rounded-lg shadow-lg text-white">
          <h3 className="text-2xl font-bold mb-4">Want to see more of my work?</h3>
          <p className="mb-6 text-gray-300">
            Discover my portfolio and projects on GitHub.
          </p>
          <Link
            href="https://avsworks.be"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200 shadow-lg"
          >
            My portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
