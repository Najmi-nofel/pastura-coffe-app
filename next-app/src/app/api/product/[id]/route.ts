import { NextRequest, NextResponse } from "next/server";

const djangoApiUrl = process.env.NEXT_PUBLIC_API_URL;

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.formData();

    const res = await fetch(`${djangoApiUrl}/menu/products/${id}/`, {
      method: "PUT",
      body: body,
    });

    const data = await res.json();
    if (res.ok) {
      return NextResponse.json(data, { status: 200 });
    }

    return NextResponse.json(data, { status: res.status });
  } catch (err) {
    console.error("Error pada Route Handler PUT /api/product/[id]", err);
    return NextResponse.json(
      {
        message: "Internal Server Error di Next.js Route Handler",
        error: String(err),
      },
      { status: 500 },
    );
  }
}
