import { NextResponse } from "next/server";

export function middleware(req) {
  const token = req.cookies.get("token")?.value;

  const publicRoutes = ["/", "/login"];
  const privateRoutes = ["/dashboard"];

  const { pathname } = req.nextUrl;

  // Agar private route hai aur login nahi
  if (privateRoutes.includes(pathname) && !token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Agar login hai aur login page open kr raha hai
  if (pathname === "/login" && token) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

// kis routes pe middleware chalega
export const config = {
  matcher: ["/dashboard", "/login"],
};