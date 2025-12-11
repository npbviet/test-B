// app/api/upload/image/route.ts
import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";

export async function POST(req: NextRequest) {
  try {
    // Get form data from request
    const formData = await req.formData();
    const file = formData.get("image") as File;

    if (!file) {
      return NextResponse.json(
        { success: false, error: "Không có file được upload" },
        { status: 400 }
      );
    }

    // Get cookies from request
    const cookies = req.cookies;
    const cookieArray: string[] = [];
    cookies.getAll().forEach((cookie) => {
      cookieArray.push(`${cookie.name}=${cookie.value}`);
    });
    const cookieHeader = cookieArray.join("; ");

    // Convert File to Blob for FormData
    const fileBlob = new Blob([await file.arrayBuffer()], { type: file.type });
    
    // Create new FormData for backend
    const backendFormData = new FormData();
    backendFormData.append("image", fileBlob, file.name);

    // Forward request to backend
    const backendResponse = await fetch(`${BACKEND_URL}/api/upload/image`, {
      method: "POST",
      body: backendFormData,
      headers: {
        Cookie: cookieHeader,
      },
    });

    const data = await backendResponse.json();

    if (!backendResponse.ok) {
      return NextResponse.json(
        { success: false, error: data.error || "Lỗi khi upload ảnh" },
        { status: backendResponse.status }
      );
    }

    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Upload proxy error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Đã xảy ra lỗi khi upload ảnh",
      },
      { status: 500 }
    );
  }
}

