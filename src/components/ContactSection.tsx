"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Check, Loader2, Mail } from "lucide-react";
import { destinations } from "@/data/destinations";

export default function ContactSection({ heading: Heading = "h2" }: { heading?: "h1" | "h2" }) {
  // Contact form submission state
  const [contactKind, setContactKind] = useState("Mobile app");
  const [contactStatus, setContactStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [contactError, setContactError] = useState("");

  /**
   * Submits contact form asynchronously to API
   */
  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setContactStatus("submitting");
    setContactError("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, interest: contactKind, message }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setContactStatus("success");
      form.reset();
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Failed to send message. Please try again.";
      setContactError(message);
      setContactStatus("error");
    }
  }

  return (
    <section
      className="wrap contact-section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div>
        <Heading id="contact-title">Contact Viruj</Heading>
        <p>
          Mobile app questions, a provider team demo, or questions about
          coverage.
          <br />
          Tell us what you need.
        </p>
        <a href={`mailto:${destinations.email}`} className="contact-link">
          <Mail size={18} aria-hidden="true" />
          {destinations.email}
        </a>
        <a href={`tel:${destinations.phone}`} className="text-link">
          +91 79829 58828
        </a>
        <Image
          className="guide-contact-art"
          src="/images/landing-physician.webp"
          alt=""
          width={1120}
          height={334}
          sizes="(max-width: 760px) 90vw, 38vw"
        />
      </div>
      <div>
        <form onSubmit={handleContactSubmit} className="contact-form">
          <fieldset>
            <legend>I’m interested in</legend>
            <div className="contact-choices">
              {["Mobile app", "Provider demo", "A question"].map((kind) => (
                <label key={kind}>
                  <input
                    type="radio"
                    name="interest"
                    value={kind}
                    checked={contactKind === kind}
                    onChange={() => setContactKind(kind)}
                  />
                  <span>{kind}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="form-row">
            <label>
              Your name
              <input
                name="name"
                autoComplete="name"
                placeholder="Full name"
                required
                maxLength={100}
              />
            </label>
            <label>
              Your email
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                maxLength={254}
              />
            </label>
          </div>
          <label>
            How can we help?
            <textarea
              name="message"
              rows={3}
              placeholder="Tell us a little about what you need."
              required
              maxLength={1500}
            />
          </label>
          <p className="form-note">
            Please leave out medical records and private health details.
          </p>

          {contactError && (
            <div className="form-error-alert" role="alert">
              <p>{contactError}</p>
            </div>
          )}

          {contactStatus === "success" ? (
            <div className="form-success-alert" role="status">
              <Check size={20} aria-hidden="true" />
              <div>
                <strong>Message sent successfully!</strong>
                <p>
                  Thank you for reaching out. Our team will get back to you
                  shortly.
                </p>
              </div>
            </div>
          ) : (
            <button
              type="submit"
              disabled={contactStatus === "submitting"}
              className="action action-primary"
            >
              {contactStatus === "submitting" ? (
                <>
                  <Loader2 className="animate-spin" size={17} />
                  Sending message...
                </>
              ) : (
                <>Send message</>
              )}
            </button>
          )}
        </form>
      </div>
    </section>
  );
}
