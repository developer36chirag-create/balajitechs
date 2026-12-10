import nodemailer from "nodemailer";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const { name, firstName, lastName, email, phone, message, interest } = body || {};
  const fullName = name || [firstName, lastName].filter(Boolean).join(" ");

  if (!firstName || !lastName || !email || !message) {
    return Response.json(
      { ok: false, error: "Please fill in your first name, last name, email and message." },
      { status: 400 }
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO_EMAIL } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO_EMAIL) {
    // No mail credentials configured yet — be honest with the caller instead
    // of pretending the message was sent. See README for setup steps.
    return Response.json(
      {
        ok: false,
        error:
          "The contact form isn't connected to an email account yet. Please call +91 87802 90170 or email info@balajitechs.com directly in the meantime.",
      },
      { status: 503 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 587,
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    await transporter.sendMail({
      from: `"Balaji Technologies Website" <${SMTP_USER}>`,
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `New enquiry from ${fullName} — Balaji Technologies site`,
      text: `Name: ${fullName}\nEmail: ${email}\nPhone: ${phone || "—"}\nInterested in: ${interest || "—"}\n\nMessage:\n${message}`,
    });

    return Response.json({ ok: true });
  } catch {
    return Response.json(
      { ok: false, error: "We couldn't send your message right now. Please try again shortly or email info@balajitechs.com." },
      { status: 500 }
    );
  }
}
