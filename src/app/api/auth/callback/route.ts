import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const code = searchParams.get("code");
  const state = searchParams.get("state") || "/admin";

  if (!code) {
    return NextResponse.json(
      { error: "Missing authorization code" },
      { status: 400 }
    );
  }

  // Exchange code for token
  const tokenResponse = await fetch(`${process.env.AUTH0_ISSUER_BASE_URL}/oauth/token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: process.env.AUTH0_CLIENT_ID,
      client_secret: process.env.AUTH0_CLIENT_SECRET,
      code,
      grant_type: "authorization_code",
      redirect_uri: `${process.env.AUTH0_BASE_URL}/api/auth/callback`,
    }),
  });

  if (!tokenResponse.ok) {
    return NextResponse.json(
      { error: "Token exchange failed" },
      { status: 500 }
    );
  }

  const { access_token, id_token } = await tokenResponse.json();

  // TODO: Store tokens in session/cookie
  // For now, just redirect to the return URL
  
  const response = NextResponse.redirect(new URL(state, process.env.AUTH0_BASE_URL));
  // Set a simple cookie indicating user is logged in
  response.cookies.set("auth0_logged_in", "true", {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  return response;
}
