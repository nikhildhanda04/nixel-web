import { NextResponse, type NextRequest } from "next/server";
import { readSession, SESSION_COOKIE } from "@/lib/session";

// The guide is for people signed in with Google: anyone else is sent to /sign-in before the page renders.
// /dashboard/auth is where a new session arrives, so it is let through.
export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/dashboard/auth") return NextResponse.next();
  if (await readSession(request.cookies.get(SESSION_COOKIE)?.value)) return NextResponse.next();
  return NextResponse.redirect(new URL("/sign-in", request.url));
}

export const config = {
  matcher: "/dashboard/:path*",
};
