import { NextResponse, type NextRequest } from "next/server";
import { readSession, SESSION_COOKIE, SESSION_MAX_AGE } from "@/lib/session";

// nikxel-api lands here after Google sign-in with ?t=<signed session>. A valid one becomes the
// site's own cookie (httpOnly, this domain only); anything else goes back to sign-in.
// Relative Locations: behind the server's proxy request.url is localhost:2005, not nikxel.ai.
const to = (path: string) => new NextResponse(null, { status: 307, headers: { Location: path } });

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("t") ?? "";
  if (!(await readSession(token))) return to("/sign-in?error=session");
  const res = to("/dashboard");
  // Secure on https (the live site); plain http only happens on localhost, where Safari refuses Secure cookies.
  res.cookies.set(SESSION_COOKIE, token, { httpOnly: true, secure: request.nextUrl.protocol === "https:", sameSite: "lax", path: "/", maxAge: SESSION_MAX_AGE });
  return res;
}
