export async function GET(request: Request) {
  try {
    console.log("[Auth Route] GET request received", {
      url: request.url,
      pathname: new URL(request.url).pathname,
      timestamp: new Date().toISOString(),
    });
    
    return new Response(JSON.stringify({
      status: "ok",
      message: "Auth endpoint working",
      timestamp: new Date().toISOString(),
    }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  } catch (error) {
    console.error("[Auth Route] Error:", error);
    return new Response(JSON.stringify({
      status: "error",
      message: error instanceof Error ? error.message : "Unknown error",
      timestamp: new Date().toISOString(),
    }), {
      status: 500,
      headers: { "content-type": "application/json" },
    });
  }
}

export async function POST(request: Request) {
  return GET(request);
}
