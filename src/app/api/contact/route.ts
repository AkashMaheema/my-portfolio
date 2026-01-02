import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";

  try {
    let payload: { name: string; email: string; message: string } | null = null;

    if (contentType.includes("application/json")) {
      payload = (await request.json()) as any;
    } else if (
      contentType.includes("application/x-www-form-urlencoded") ||
      contentType.includes("multipart/form-data")
    ) {
      const form = await request.formData();
      payload = {
        name: String(form.get("name") || ""),
        email: String(form.get("email") || ""),
        message: String(form.get("message") || ""),
      };
    }

    if (!payload || !payload.name || !payload.email || !payload.message) {
      return NextResponse.json(
        { ok: false, error: "Invalid request" },
        { status: 400 }
      );
    }

    // Placeholder handler: In production, integrate with an email service (Resend, SendGrid, etc.)
    // For now, just echo back success.
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: "Unexpected error" },
      { status: 500 }
    );
  }
}
