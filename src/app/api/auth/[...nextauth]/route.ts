export async function GET(request: Request) {
  // Temporary mock endpoint
  const url = new URL(request.url);
  const pathname = url.pathname;

  if (pathname.includes("/signin")) {
    return new Response(JSON.stringify({
      url: "https://accounts.google.com/o/oauth2/v2/auth?client_id=test",
    }), { headers: { "content-type": "application/json" } });
  }

  if (pathname.includes("/providers")) {
    return new Response(JSON.stringify({
      google: {
        id: "google",
        name: "Google",
        signinUrl: "https://www.reillydesignstudio.com/api/auth/signin/google",
        callbackUrl: "https://www.reillydesignstudio.com/api/auth/callback/google",
      },
    }), { headers: { "content-type": "application/json" } });
  }

  return new Response(JSON.stringify({ message: "Auth endpoint mock" }), {
    headers: { "content-type": "application/json" },
  });
}

export async function POST(request: Request) {
  return GET(request);
}
