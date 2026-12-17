import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/session";

// A form post from the guide's sidebar: drop the session and go home.
export async function POST() {
  // Relative, as in ../auth/route.ts: request.url is the proxy's localhost:2005.
  const res = new NextResponse(null, { status: 303, headers: { Location: "/" } });
  res.cookies.delete(SESSION_COOKIE);
  return res;
}
