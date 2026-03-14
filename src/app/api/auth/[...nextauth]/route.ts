// Completely barebones - no imports, no dependencies
export async function GET() {
  return Response.json({ status: "ok", timestamp: new Date().toISOString() });
}

export async function POST() {
  return Response.json({ status: "ok", timestamp: new Date().toISOString() });
}
