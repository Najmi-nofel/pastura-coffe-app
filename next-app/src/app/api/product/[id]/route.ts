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

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  try {
    const res = await fetch(`${djangoApiUrl}/menu/products/${id}/`, {
      method: "DELETE",
    });
    if (res.ok) {
      return NextResponse.json(
        { message: "Product deleted successfully" },
        { status: 200 },
      );
    }

    return NextResponse.json(
      { message: `Failed to delete product in Django (Status: ${res.status})` },
      { status: res.status },
    );
  } catch (error) {
    console.error("Error pada Route Handler DELETE /api/product/[id]", error);
    return NextResponse.json(
      {
        message: "Internal Server Error di Next.js Route Handler",
        error: String(error),
      },
      { status: 500 },
    );
  }
}
