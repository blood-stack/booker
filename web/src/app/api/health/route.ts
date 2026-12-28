export const dynamic = "force-dynamic";

export function GET() {
  const configured = [
    process.env.DATABASE_URL,
    process.env.GITHUB_CLIENT_ID,
    process.env.GITHUB_CLIENT_SECRET,
  ].every((value) => value?.trim());

  return Response.json({ configured }, {
    status: configured ? 200 : 503,
    headers: { "Cache-Control": "no-store" },
  });
}
