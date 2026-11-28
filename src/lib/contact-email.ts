import { Resend } from "resend";
import { z } from "zod";

export const contactMessage = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().max(254).email(),
  message: z.string().trim().min(1).max(1500),
});

export function sendContactEmail(
  apiKey: string,
  from: string,
  to: string,
  { name, email, message }: z.infer<typeof contactMessage>,
) {
  return new Resend(apiKey).emails.send({
    from,
    to,
    reply_to: email,
    subject: "New inquiry from virujhealth.com",
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  });
}
