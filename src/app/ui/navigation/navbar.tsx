"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import type { User } from "@/app/lib/definitions";
import {
  AcademicCapIcon,
  InformationCircleIcon,
  ListBulletIcon,
  BookOpenIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch("/api/auth/user", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
        }
      } catch (err) {
        console.error("Error fetching user:", err);
      }
    };

    fetchUser();
  }, []);

  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/login" });
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 right-4 z-50 p-3 rounded-lg bg-slate-800 text-white shadow-lg hover:bg-slate-700 transition-colors"
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? (
          <XMarkIcon className="h-6 w-6" />
        ) : (
          <Bars3Icon className="h-6 w-6" />
        )}
      </button>

      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col bg-gradient-to-b from-slate-800 to-slate-900 shadow-xl transition-transform duration-300 lg:translate-x-0 ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="p-6">
          <Link
            className="group mb-6 flex h-16 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 p-4 shadow-lg transition-all duration-300 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl hover:scale-105"
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div className="flex items-center space-x-3">
              <BookOpenIcon className="h-6 w-6 text-white" />
              <span className="text-lg font-bold text-white tracking-wide">
                The Grand Library
              </span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 px-6">
          <ul className="space-y-2">
            <li>
              <Link
                href="/books"
                className="flex items-center space-x-3 rounded-lg px-4 py-3 text-gray-300 transition-all duration-200 hover:bg-slate-700 hover:text-white group"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <BookOpenIcon className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors" />
                <span className="font-medium">Books</span>
              </Link>
            </li>
            <li>
              <Link
                href="/wishlist"
                className="flex items-center space-x-3 rounded-lg px-4 py-3 text-gray-300 transition-all duration-200 hover:bg-slate-700 hover:text-white group"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <ListBulletIcon className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors" />
                <span className="font-medium">Wishlist</span>
              </Link>
            </li>

            {user?.role === "STAFF" && (
              <li>
                <Link
                  href="/users"
                  className="flex items-center space-x-3 rounded-lg px-4 py-3 text-gray-300 transition-all duration-200 hover:bg-slate-700 hover:text-white group"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <AcademicCapIcon className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors" />
                  <span className="font-medium">users</span>
                </Link>
              </li>
            )}

            <li>
              <Link
                href="/about"
                className="flex items-center space-x-3 rounded-lg px-4 py-3 text-gray-300 transition-all duration-200 hover:bg-slate-700 hover:text-white group"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <InformationCircleIcon className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors" />
                <span className="font-medium">About</span>
              </Link>
            </li>
          </ul>
        </nav>

        <div className="p-6 border-t border-slate-700">
          <button
            onClick={handleSignOut}
            type="button"
            className="flex w-full items-center justify-center space-x-3 rounded-lg bg-red-600 px-4 py-3 text-white font-medium transition-all duration-200 hover:bg-red-700 hover:shadow-lg group"
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5 group-hover:rotate-12 transition-transform duration-200" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </>
  );
}
