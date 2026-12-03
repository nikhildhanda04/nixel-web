import { NextResponse, type NextRequest } from "next/server";
import { readSession, SESSION_COOKIE, SESSION_MAX_AGE } from "@/lib/session";

// nikxel-api lands here after Google sign-in with ?t=<signed session>. A valid one becomes the
// site's own cookie (httpOnly, this domain only); anything else goes back to sign-in.
export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("t") ?? "";
  if (!(await readSession(token))) return NextResponse.redirect(new URL("/sign-in?error=session", request.url));
  const res = NextResponse.redirect(new URL("/dashboard", request.url));
  // Secure on https (the live site); plain http only happens on localhost, where Safari refuses Secure cookies.
  res.cookies.set(SESSION_COOKIE, token, { httpOnly: true, secure: request.nextUrl.protocol === "https:", sameSite: "lax", path: "/", maxAge: SESSION_MAX_AGE });
  return res;
}
