import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

const staffOnlyRoutes = ["/books/new", "/students", "/students/:path*"];

export default withAuth(
  function middleware(req) {
    if (
      req.nextUrl.pathname.startsWith("/login") ||
      req.nextUrl.pathname.startsWith("/register")
    ) {
      return NextResponse.next();
    }

    if (!req.nextauth.token || !req.nextauth.token.role) {
      return NextResponse.redirect(new URL("/login", req.url));
    }

    if (req.nextauth.token.role === "STUDENT") {
      if (
        staffOnlyRoutes.includes(req.nextUrl.pathname) ||
        (req.nextUrl.pathname.startsWith("/books/") &&
          req.nextUrl.pathname.includes("/edit"))
      ) {
        return NextResponse.redirect(new URL("/unauthorized", req.url));
      }
    }
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        if (
          req.nextUrl.pathname.startsWith("/login") ||
          req.nextUrl.pathname.startsWith("/register")
        ) {
          return true;
        }
        return !!token;
      },
    },
    pages: {
      signIn: "/login",
    },
  }
);

export const config = {
  matcher: [
    "/",
    "/authors/:path*",
    "/books/:path*/edit",
    "/books/new",
    "/wishlist",
    "/login",
    "/register",
    "/students",
    "/students/:path*",
    "/users/:path*",
    "/my-loans",
    "/account",
  ],
};
