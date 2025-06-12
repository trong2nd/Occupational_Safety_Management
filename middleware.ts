import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  //   console.log("===> Middleware đã được chạy");
  const token = request.cookies.get("accessToken")?.value;
  const pathname = request.nextUrl.pathname;

  const isProtected = pathname.startsWith("/dashboard/departments");

  // console.log("pathname", pathname);
  // console.log("isProtected", isProtected);

  if (!isProtected && !token) {
    // console.log("isProtected && !token");
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // console.log("token", token);
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"], // KHÔNG include "/login"
};
