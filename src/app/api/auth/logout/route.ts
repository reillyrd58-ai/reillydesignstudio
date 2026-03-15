import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const returnTo = searchParams.get("returnTo") || "/";

  const logoutUrl = new URL(`${process.env.AUTH0_ISSUER_BASE_URL}/v2/logout`);
  logoutUrl.searchParams.set("client_id", process.env.AUTH0_CLIENT_ID || "");
  logoutUrl.searchParams.set("returnTo", `${process.env.AUTH0_BASE_URL}${returnTo}`);

  const response = NextResponse.redirect(logoutUrl);
  response.cookies.delete("auth0_logged_in");

  return response;
}
