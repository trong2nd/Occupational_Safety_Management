import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtDecode } from "jwt-decode";
import { UserType } from "@libs/shared/core/enums/user-type.enum";

export interface DecodedToken {
  id: string;
  fullName: string;
  type: UserType;
  roleId: string | null;
  iat: number;
  exp: number;
}

export function middleware(request: NextRequest) {
  const token = request.cookies.get("accessToken")?.value;

  const pathname = request.nextUrl.pathname;

  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  let decoded: DecodedToken;

  try {
    decoded = jwtDecode<DecodedToken>(token);
  } catch (error) {
    console.error("Failed to decode access token:", error);
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (pathname === "/dashboard" || pathname === "/") {
    if (decoded.type === UserType.ADMIN) {
      return NextResponse.redirect(
        new URL("/dashboard/departments", request.url)
      );
    } else if (decoded.type === UserType.BUSINESS) {
      return NextResponse.redirect(new URL("/dashboard/reports", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
