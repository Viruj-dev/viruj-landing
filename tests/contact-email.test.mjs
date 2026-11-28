import assert from "node:assert/strict";
import { test } from "node:test";
import { destinations } from "../src/data/destinations.ts";
import { contactMessage, sendContactEmail } from "../src/lib/contact-email.ts";

const message = {
  name: " Asha ",
  email: " asha@example.com ",
  message: " Help with A&B?\n<Please reply> ",
};

test("contact email keeps the support inbox as recipient and lets staff reply to the visitor", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () => Response.json({ id: "email-1" }));
  const result = await sendContactEmail(
    "re_test",
    "Viruj Health <support@virujhealth.com>",
    destinations.email,
    contactMessage.parse(message),
  );

  assert.equal(result.data.id, "email-1");
  assert.equal(fetch.mock.callCount(), 1);
  const [url, request] = fetch.mock.calls[0].arguments;
  assert.equal(new URL(url).pathname, "/emails");
  assert.equal(request.method, "POST");
  assert.deepEqual(JSON.parse(request.body), {
    from: "Viruj Health <support@virujhealth.com>",
    to: "support@virujhealth.com",
    reply_to: "asha@example.com",
    subject: "New inquiry from virujhealth.com",
    text: "Name: Asha\nEmail: asha@example.com\n\nHelp with A&B?\n<Please reply>",
  });
});

test("contact email rejects invalid reply addresses and blank or oversized messages", () => {
  assert.equal(contactMessage.safeParse({ ...message, email: "a@example.com\nb@example.com" }).success, false);
  assert.equal(contactMessage.safeParse({ ...message, message: "   " }).success, false);
  assert.equal(contactMessage.safeParse({ ...message, message: "x".repeat(1501) }).success, false);
});
