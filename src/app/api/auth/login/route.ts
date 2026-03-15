import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const returnTo = searchParams.get("returnTo") || "/admin";
  
  const authUrl = new URL(process.env.AUTH0_ISSUER_BASE_URL + "/authorize");
  authUrl.searchParams.set("client_id", process.env.AUTH0_CLIENT_ID || "");
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("redirect_uri", `${process.env.AUTH0_BASE_URL}/api/auth/callback`);
  authUrl.searchParams.set("scope", "openid profile email");
  authUrl.searchParams.set("state", returnTo);

  return NextResponse.redirect(authUrl);
}
