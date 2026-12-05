import { NextResponse, NextRequest } from "next/server";

const djangoApiUrl = process.env.NEXT_PUBLIC_API_URL;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const categoryId = searchParams.get("category");

  let targetUrl = `${djangoApiUrl}/menu/products/`;
  if (categoryId) targetUrl += `?category=${categoryId}`;

  try {
    const res = await fetch(targetUrl, {
      method: "GET",
      cache: "no-store",
    });
    if (!res.ok) {
      const errData = await res.json();
      console.log(errData);
      return NextResponse.json(errData, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      { error: "Internal Server Error", err },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const res = await fetch(`${djangoApiUrl}/menu/products/`, {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      const errData = await res.json();
      console.log(errData);
      return NextResponse.json(errData, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json(data, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: "Internal Server Error", err },
      { status: 500 },
    );
  }
}
