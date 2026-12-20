import { getPrismaClient } from "@/lib/db";

type ContactSubmission = {
  name: string;
  email: string;
  message: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isContactSubmission(value: unknown): value is ContactSubmission {
  return (
    isRecord(value) &&
    typeof value.name === "string" &&
    typeof value.email === "string" &&
    typeof value.message === "string"
  );
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Invalid request body." }, { status: 400 });
  }

  if (!isContactSubmission(body)) {
    return Response.json({ message: "Please provide a name, email, and message." }, { status: 400 });
  }

  const name = body.name.trim();
  const email = body.email.trim();
  const message = body.message.trim();

  if (
    !name ||
    name.length > 100 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !message ||
    message.length > 5000
  ) {
    return Response.json(
      { message: "Please check your details and keep your message under 5,000 characters." },
      { status: 400 },
    );
  }

  const { DATABASE_URL, RESEND_API_KEY, RESEND_URL, CONTACT_EMAIL, RESEND_FROM_EMAIL } = process.env;
  if (!DATABASE_URL || !RESEND_API_KEY || !RESEND_URL || !CONTACT_EMAIL || !RESEND_FROM_EMAIL) {
    console.error(
      "Contact form requires DATABASE_URL, RESEND_API_KEY, RESEND_URL, CONTACT_EMAIL, and RESEND_FROM_EMAIL.",
    );
    return Response.json(
      { message: "The contact form is not configured yet. Please try again later." },
      { status: 503 },
    );
  }

  try {
    await getPrismaClient().contactMessage.create({
      data: { name, email, message },
    });
  } catch (error) {
    console.error("Failed to save contact message:", error);
    return Response.json(
      { message: "Your message could not be saved. Please try again later." },
      { status: 500 },
    );
  }

  try {
    const emailResponse = await fetch(RESEND_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: RESEND_FROM_EMAIL,
        to: [CONTACT_EMAIL],
        reply_to: email,
        subject: `Unitro contact form: ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!emailResponse.ok) {
      console.error("Resend rejected contact notification:", emailResponse.status);
      console.error("Resend response body:", await emailResponse.text());
      return Response.json(
        {
          message:
            "Your message was saved, but the email notification could not be sent. Please contact me directly.",
          saved: true,
        },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("Failed to send contact notification:", error);
    return Response.json(
      {
        message:
          "Your message was saved, but the email notification could not be sent. Please contact me directly.",
        saved: true,
      },
      { status: 502 },
    );
  }

  return Response.json({ message: "Message sent. Thanks for reaching out!" });
}
