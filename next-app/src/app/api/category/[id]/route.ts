import { NextRequest, NextResponse } from "next/server";

const djangoApiUrl = process.env.NEXT_PUBLIC_API_URL;

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const res = await fetch(`${djangoApiUrl}/menu/categories/${id}/update`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    if (res.ok) {
      return NextResponse.json(data, { status: 200 });
    }
    return NextResponse.json(data, { status: res.status });
  } catch (err) {
    console.error("Failed to Update Category", err);
    return NextResponse.json(
      { message: "error while editting category", error: String(err) },
      { status: 500 },
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const res = await fetch(`${djangoApiUrl}/menu/categories/${id}/delete`, {
      method: "DELETE",
    });
    if (res.ok) {
      return NextResponse.json(
        { message: "Category deleted success" },
        { status: 200 },
      );
    }
    return NextResponse.json(
      {
        message: `Failed to delete category in Django (status: ${res.status})`,
      },
      { status: res.status },
    );
  } catch (err) {
    console.error("Error pada Route Handler DELETE /api/category/[id]", err);
    return NextResponse.json(
      {
        message: "Internal Server Error di Next.js Route Handler",
        errror: String(err),
      },
      { status: 500 },
    );
  }
}
