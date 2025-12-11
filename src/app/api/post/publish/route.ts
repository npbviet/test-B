// app/api/post/publish/route.ts
import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const cookieHeader = req.cookies
      .getAll()
      .map((c) => `${c.name}=${c.value}`)
      .join("; ");

    const backendResponse = await fetch(`${BACKEND_URL}/api/post/publish`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(cookieHeader ? { Cookie: cookieHeader } : {}),
      },
      body: JSON.stringify(body),
    });

    const data = await backendResponse.json();
    return NextResponse.json(data, { status: backendResponse.status });
  } catch (error: any) {
    console.error("Publish post proxy error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Đã xảy ra lỗi khi đăng bài",
      },
      { status: 500 }
    );
  }
}
