"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Check, Mail, Phone } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { destinations } from "@/data/destinations";
import { useLandingReveal } from "@/components/landing-motion";
import styles from "./ContactSection.module.css";

const socialProfiles = [
  { label: "Instagram", href: "https://www.instagram.com/viruj.health/", Icon: FaInstagram },
  { label: "X", href: "https://x.com/VirujHealth", Icon: FaXTwitter },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/viruj-health", Icon: FaLinkedin },
  { label: "Facebook", href: "https://www.facebook.com/people/Virujhealth/61585235254782/", Icon: FaFacebook },
];

export default function ContactSection({ heading: Heading = "h2" }: { heading?: "h1" | "h2" }) {
  const reveal = useLandingReveal();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const firstName = String(fields.get("firstName") ?? "").trim();
    const lastName = String(fields.get("lastName") ?? "").trim();
    const name = [firstName, lastName].filter(Boolean).join(" ");
    setSent(false);
    if (!firstName || name.length > 100) {
      setError("Enter your first name and keep your full name within 100 characters.");
      return;
    }
    setSending(true);
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email: fields.get("email"), message: fields.get("message") }),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) {
        setError(result.error || "We couldn't send your message. Please try again.");
        return;
      }
      form.reset();
      setSent(true);
    } catch {
      setError("We couldn't send your message. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      className={styles.section}
      id="contact"
      aria-labelledby="contact-title"
    >
      <motion.header className={styles.intro} {...reveal()}>
        <Heading id="contact-title">Contact our team</Heading>
        <p>Ask a question, share feedback, or request a demo for your care team.</p>
      </motion.header>
      <div className={styles.content}>
        <motion.form
          method="post"
          onSubmit={handleContactSubmit}
          onChange={() => setSent(false)}
          className={styles.form}
          {...reveal(0.08)}
        >
          <div className={styles.nameRow}>
            <label>
              First name
              <input
                name="firstName"
                autoComplete="given-name"
                placeholder="First name"
                required
                maxLength={100}
                readOnly={sending}
              />
            </label>
            <label>
              Last name <span className={styles.optional}>(optional)</span>
              <input
                name="lastName"
                autoComplete="family-name"
                placeholder="Last name"
                maxLength={100}
                readOnly={sending}
              />
            </label>
          </div>
          <label>
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              maxLength={254}
              readOnly={sending}
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows={5}
              placeholder="Leave us a message…"
              required
              maxLength={1500}
              readOnly={sending}
              aria-describedby="contact-message-note"
            />
          </label>
          <p className={styles.note} id="contact-message-note">
            Please leave out medical records and private health details.
          </p>
          <button type="submit" disabled={sending} className={`action action-primary ${styles.submit}`}>
            {sending ? "Sending…" : "Send message"}
          </button>
          {error && <p className="form-error-alert" role="alert">{error}</p>}
          <div className={sent ? "form-success-alert" : "sr-only"} role="status">
            {sent && <><Check size={18} aria-hidden="true" /> Message sent. Thank you for contacting Viruj.</>}
          </div>
        </motion.form>
        <motion.aside className={styles.details} aria-label="Other ways to contact Viruj Health" {...reveal(0.16)}>
          <div>
            <h2>Email us</h2>
            <p>For support, feedback, or demo requests.</p>
            <a href={`mailto:${destinations.email}`}>
              <Mail size={18} aria-hidden="true" />
              {destinations.email}
            </a>
          </div>
          <div>
            <h2>Call us</h2>
            <p>Speak with the Viruj Health team.</p>
            <a href={`tel:${destinations.phone}`}>
              <Phone size={18} aria-hidden="true" />
              +91 79829 58828
            </a>
          </div>
          <div>
            <h2>Follow Viruj</h2>
            <ul className={styles.socialLinks}>
              {socialProfiles.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    <Icon size={17} aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
