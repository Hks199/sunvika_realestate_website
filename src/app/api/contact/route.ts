import { NextResponse } from "next/server";

type Enquiry = {
  name?: string;
  phone?: string;
  email?: string;
  interest?: string;
  message?: string;
};

const clean = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Enquiry;
  try {
    body = (await request.json()) as Enquiry;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const enquiry = {
    name: clean(body.name, 100),
    phone: clean(body.phone, 20),
    email: clean(body.email, 120),
    interest: clean(body.interest, 120),
    message: clean(body.message, 2000),
  };

  if (enquiry.name.length < 2) {
    return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  }
  if (!/^[0-9+\-\s]{10,15}$/.test(enquiry.phone)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid phone number." }, { status: 400 });
  }
  if (enquiry.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  // TODO: deliver the lead: send an email (e.g. Resend / Nodemailer),
  // save it to a database or push it to your CRM / Google Sheet.
  console.log("New enquiry:", enquiry);

  return NextResponse.json({ ok: true });
}
