import { NextRequest, NextResponse } from "next/server";

export async function middleware(req: NextRequest) {
  if (!req.nextUrl.pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  // Check for Auth0 session cookie
  // Auth0 NextJS SDK uses a session cookie named 'appSession'
  const sessionCookie = req.cookies.get("appSession");

  if (!sessionCookie) {
    // Redirect to Auth0 login with return URL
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
