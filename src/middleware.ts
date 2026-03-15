import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@auth0/nextjs-auth0/edge";

export async function middleware(req: NextRequest) {
  if (!req.nextUrl.pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  // Check for Auth0 session
  const session = await getSession();

  if (!session) {
    const baseUrl = "https://www.reillydesignstudio.com";
    const loginUrl = new URL("/api/auth/login", baseUrl);
    loginUrl.searchParams.set("returnTo", `${baseUrl}${req.nextUrl.pathname}`);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
