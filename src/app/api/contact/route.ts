import { destinations } from "@/data/destinations";
import { contactMessage, sendContactEmail } from "@/lib/contact-email";

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return Response.json({ error: "Expected a JSON request." }, { status: 415 });
  }

  const parsed = contactMessage.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json(
      { error: "Enter your name, a valid email address, and a message of up to 1,500 characters." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("Contact email requires RESEND_API_KEY.");
    return Response.json(
      { error: "The contact form is temporarily unavailable. Please use the email address on this page." },
      { status: 503 },
    );
  }

  const from = process.env.CONTACT_FROM_EMAIL?.trim() || "Viruj Health <support@virujhealth.com>";
  try {
    const { data, error } = await sendContactEmail(apiKey, from, destinations.email, parsed.data);
    if (!error && data?.id) return Response.json({ success: true });
    console.error("Contact email was rejected by Resend.", error?.name);
  } catch {
    console.error("Contact email request failed.");
  }

  return Response.json(
    { error: "We couldn't send your message. Please try again." },
    { status: 502 },
  );
}
