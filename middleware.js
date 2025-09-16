import { NextResponse } from "next/server";

export const middleware = (request) => {
  const user = JSON.parse(request.cookies.get("user")?.value || "{}");

  if (
    (request.nextUrl.pathname.startsWith("/shopping-cart") ||
      request.nextUrl.pathname.startsWith("/sign-in")) &&
    user.username === "admin" &&
    user.email === "admin@gmail.com"
  ) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (
    (request.nextUrl.pathname.startsWith("/admin") &&
      user.username !== "admin") ||
    (request.nextUrl.pathname.startsWith("/admin") &&
      user.email !== "admin@gmail.com")
  ) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }
};

export const config = {
  matcher: ["/shopping-cart/:path*", "/sign-in/:path*", "/admin/:path*"],
};
