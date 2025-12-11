// app/api/auth/route.ts
// Front-end chỉ proxy OAuth callback sang backend
import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const queryString = url.search;
  return NextResponse.redirect(`${BACKEND_URL}/api/auth${queryString}`);
}
