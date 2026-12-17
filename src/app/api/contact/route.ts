import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const company = typeof body.company === "string" ? body.company.trim() : "";
    const roleOrPhone =
      typeof body.roleOrPhone === "string" ? body.roleOrPhone.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 }
      );
    }

    if (!email || !EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!message || message.length < 6) {
      return NextResponse.json(
        { error: "Please share a short note about your project or inquiry." },
        { status: 400 }
      );
    }

    // Optional webhook forward (e.g., Formspree / Resend / Slack) when configured in server env
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const forwardRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          roleOrPhone,
          message,
          submittedAt: new Date().toISOString(),
        }),
      });
      if (!forwardRes.ok) {
        return NextResponse.json(
          { error: "Failed to forward message to destination webhook." },
          { status: 502 }
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        received: {
          name,
          email,
          timestamp: new Date().toISOString(),
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
