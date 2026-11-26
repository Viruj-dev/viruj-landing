"use client";

import {
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  Check,
  ChevronDown,
  ClipboardList,
  Hospital,
  Monitor,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Search,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import { ErpWorkspacePreview, WebAppointmentPreview } from "@/components/ProductPreviews";
import { destinations } from "@/data/destinations";

type Feature = {
  name: string;
  icon: typeof Search;
  title: string;
  text: string;
  image: string;
  alt: string;
};

const features: Feature[] = [
  {
    name: "Find care",
    icon: Search,
    title: "Find the right place to start.",
    text: "Browse doctors, hospitals, clinics, and labs. See department, practice, and fee before you book.",
    image: "doctors",
    alt: "Viruj mobile app showing nearby doctors and departments",
  },
  {
    name: "Book a visit",
    icon: CalendarDays,
    title: "Book without the back-and-forth.",
    text: "Choose a doctor and practice, add your details, and request a time. Your care team reviews the request.",
    image: "booking",
    alt: "Viruj mobile app appointment request form",
  },
  {
    name: "My Health",
    icon: ClipboardList,
    title: "Know where your visit stands.",
    text: "See current and past appointments, check their status, and book again from your history.",
    image: "health",
    alt: "Viruj mobile app showing current and past appointments",
  },
  {
    name: "Ask AI",
    icon: Sparkles,
    title: "Make sense of health questions.",
    text: "Ask in your own words. Viruj AI helps explain topics and prepare questions for your doctor.",
    image: "ai",
    alt: "Viruj mobile AI assistant with example health questions",
  },
];

const faqs: Array<[string, string]> = [
  [
    "What is Viruj?",
    "Viruj connects a patient app with a workspace for care teams. Patients find care and request visits across departments and clinics. Providers manage those requests and their daily work seamlessly.",
  ],
  [
    "How do I get the app?",
    "Join our early access waitlist below with your name and email. We'll notify you as soon as the app is ready for your device and available in your city.",
  ],
  [
    "Is my appointment confirmed as soon as I book?",
    "No. You send a request first. The provider reviews it, and you can check the status in My Health.",
  ],
  [
    "Can AI replace my doctor?",
    "No. Viruj AI offers general health information and visit preparation. It does not diagnose, prescribe, or replace a doctor. For urgent care, contact local emergency services.",
  ],
  [
    "Which cities are currently supported?",
    "Viruj is currently operational in Noida, Greater Noida, and Ghaziabad, with regional provider expansion in progress across Delhi NCR and beyond.",
  ],
  [
    "Can I view my past medical records in Viruj?",
    "Yes. You can upload previous prescriptions, lab reports, and doctor notes to your personal My Health timeline. New appointments and diagnostics booked via Viruj automatically sync to your timeline.",
  ],
];

const easeOut = [0.22, 1, 0.36, 1] as const;

function SectionBlock({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

function Action({
  href,
  onClick,
  children,
  secondary = false,
  className = "",
}: {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  secondary?: boolean;
  className?: string;
}) {
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`action ${secondary ? "action-secondary" : "action-primary"} ${className}`}
      >
        {children}
      </button>
    );
  }

  return (
    <a
      href={href || "#"}
      className={`action ${secondary ? "action-secondary" : "action-primary"} ${className}`}
    >
      {children}
    </a>
  );
}

function Phone({
  screen,
  alt,
  className = "",
  priority = false,
}: {
  screen: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`phone ${className}`}>
      <Image
        key={screen}
        className="preview-screen-enter"
        src={`/screens/mobile/${screen}.jpg?v=2`}
        alt={alt}
        width={390}
        height={844}
        sizes="(max-width: 600px) 65vw, 300px"
        priority={priority}
      />
      <span className="phone-camera" aria-hidden="true" />
    </div>
  );
}

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Viruj Health home">
      <Image src="/brand/logo.png" alt="Viruj Health Logo" width={34} height={34} />
      <span>
        viruj<span className="brand-dot">.</span>
        <span className="brand-health"> health</span>
      </span>
    </Link>
  );
}

export default function LandingPage() {
  const startDialog = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  // Dialog view state: "select" | "waitlist" | "waitlist-success"
  const [dialogView, setDialogView] = useState<
    "select" | "waitlist" | "waitlist-success"
  >("select");
  const [waitlistLoading, setWaitlistLoading] = useState(false);
  const [waitlistError, setWaitlistError] = useState("");
  const [waitlistEmailSubmitted, setWaitlistEmailSubmitted] = useState("");

  // Contact form submission state
  const [contactKind, setContactKind] = useState("App access");
  const [contactStatus, setContactStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [contactError, setContactError] = useState("");

  const feature = features[activeFeature];

  function openGetStarted(view: "select" | "waitlist" = "select") {
    setDialogView(view);
    setWaitlistError("");
    startDialog.current?.showModal();
  }

  /**
   * Submits early access waitlist form asynchronously to API
   */
  async function handleWaitlistSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setWaitlistLoading(true);
    setWaitlistError("");

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const city = String(formData.get("city") || "Delhi NCR").trim();

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, city, role: "patient" }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to join waitlist.");
      }

      setWaitlistEmailSubmitted(email);
      setDialogView("waitlist-success");
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to submit. Please try again.";
      setWaitlistError(message);
    } finally {
      setWaitlistLoading(false);
    }
  }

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

  /**
   * Moves feature selection with keyboard arrows, Home, and End.
   */
  function handleFeatureKey(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? (index + 1) % features.length
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? (index + features.length - 1) % features.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? features.length - 1
              : null;

    if (next === null) {
      return;
    }

    event.preventDefault();
    setActiveFeature(next);
    document.getElementById(`feature-tab-${next}`)?.focus();
  }

  return (
    <div className="viruj-landing">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header
        className="site-header"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setMenuOpen(false);
            document.getElementById("navigation-toggle")?.focus();
          }
        }}
      >
        <div className="wrap header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#web-app">Web app</a>
            <a href="#patients">Mobile app</a>
            <a href="#organizations">ERP</a>
            <a href="#about">About</a>
          </nav>
          <div className="header-actions">
            <button
              className="action action-primary header-get-started-btn"
              type="button"
              aria-label="Get started"
              aria-haspopup="dialog"
              onClick={() => {
                setMenuOpen(false);
                openGetStarted("select");
              }}
            >
              <span className="header-btn-text">Get started</span>
            </button>
            <button
              className="menu-button"
              id="navigation-toggle"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              className="mobile-nav wrap"
              id="mobile-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: easeOut }}
            >
              {[
                ["Web app", "#web-app"],
                ["Mobile app", "#patients"],
                ["ERP", "#organizations"],
                ["About & Coverage", "#about"],
                ["How it works", "#how-it-works"],
                ["Questions", "#faq"],
                ["Provider login", destinations.provider],
              ].map(([text, href]) => (
                <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                  {text}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Interactive Get Started / Waitlist Dialog */}
      <dialog
        ref={startDialog}
        className="start-dialog"
        aria-labelledby="start-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            startDialog.current?.close();
          }
        }}
      >
        <div className="start-dialog-panel">
          <button
            type="button"
            className="dialog-close"
            aria-label="Close dialog"
            onClick={() => startDialog.current?.close()}
          >
            <X size={20} aria-hidden="true" />
          </button>

          {dialogView === "select" && (
            <>
              <p className="eyebrow">GET STARTED WITH VIRUJ</p>
              <h2 id="start-dialog-title">Choose a Viruj product</h2>
              <div className="start-dialog-choices">
                <a href={destinations.webApp} className="start-dialog-choice">
                  <span className="choice-icon"><Monitor size={24} aria-hidden="true" /></span>
                  <span><strong>Web app</strong><small>Find care in your browser</small></span>
                </a>
                {destinations.playStore ? (
                  <a
                    href={destinations.playStore}
                    className="start-dialog-choice"
                  >
                    <span className="choice-icon">
                      <Smartphone size={24} aria-hidden="true" />
                    </span>
                    <span>
                      <strong>Mobile app</strong>
                      <small>Get the app on Google Play</small>
                    </span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="start-dialog-choice"
                    onClick={() => setDialogView("waitlist")}
                  >
                    <span className="choice-icon">
                      <Smartphone size={24} aria-hidden="true" />
                    </span>
                    <span>
                      <strong>Mobile app</strong>
                      <small>Join early access waitlist</small>
                    </span>
                  </button>
                )}
                <a href={destinations.provider} className="start-dialog-choice">
                  <span className="choice-icon">
                    <Hospital size={24} aria-hidden="true" />
                  </span>
                  <span>
                    <strong>Viruj ERP</strong>
                    <small>Open the provider workspace</small>
                  </span>
                </a>
              </div>
            </>
          )}

          {dialogView === "waitlist" && (
            <div className="waitlist-flow">
              <button
                type="button"
                className="waitlist-back-btn"
                onClick={() => setDialogView("select")}
              >
                ← Back to options
              </button>
              <p className="eyebrow">EARLY ACCESS WAITLIST</p>
              <h2 id="start-dialog-title">Join the Patient App Waitlist</h2>
              <p className="waitlist-desc">
                Be the first to access Viruj in your city. We&apos;ll notify you
                as soon as early access opens.
              </p>

              <form onSubmit={handleWaitlistSubmit} className="waitlist-form">
                <label>
                  Full Name
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="e.g. Priya Sharma"
                    maxLength={80}
                  />
                </label>

                <label>
                  Email Address
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    maxLength={100}
                  />
                </label>

                <label>
                  Your City / Area
                  <input
                    name="city"
                    type="text"
                    placeholder="e.g. Noida, Greater Noida, Ghaziabad"
                    defaultValue="Noida"
                    maxLength={60}
                  />
                </label>

                {waitlistError && (
                  <p className="form-error-alert" role="alert">
                    {waitlistError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={waitlistLoading}
                  className="action action-primary waitlist-submit-btn"
                >
                  {waitlistLoading ? (
                    <>
                      <Loader2 className="animate-spin" size={17} />
                      Joining waitlist...
                    </>
                  ) : (
                    <>
                      Get Early Access
                    </>
                  )}
                </button>
              </form>
            </div>
          )}

          {dialogView === "waitlist-success" && (
            <div className="waitlist-success-panel">
              <div className="success-badge-icon">
                <Check size={28} aria-hidden="true" />
              </div>
              <p className="eyebrow">YOU&apos;RE ON THE LIST!</p>
              <h2>Thank you for joining.</h2>
              <p>
                We&apos;ve reserved your early access spot. An invitation will
                be sent to <strong>{waitlistEmailSubmitted}</strong> as soon as
                rollouts begin.
              </p>
              <div
                className="actions"
                style={{ marginTop: 24, justifyContent: "center" }}
              >
                <button
                  type="button"
                  className="action action-primary"
                  onClick={() => startDialog.current?.close()}
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </dialog>

      <main id="main">
        <section className="guide-intro wrap" aria-labelledby="hero-title">
          <div className="guide-hero-copy">
            <h1 id="hero-title">Healthcare, connected.</h1>
            <p>Find care on the web. Follow visits on your phone. Run your practice with Viruj ERP.</p>
          </div>
          <nav className="guide-launcher" aria-label="Explore Viruj products">
            <a href="#web-app">
              <Monitor aria-hidden="true" />
              <strong>Web app</strong>
              <span>Find a doctor</span>
            </a>
            <a href="#patients">
              <Smartphone aria-hidden="true" />
              <strong>Mobile app</strong>
              <span>Follow your visits</span>
            </a>
            <a href="#organizations">
              <Hospital aria-hidden="true" />
              <strong>Viruj ERP</strong>
              <span>Run your practice</span>
            </a>
          </nav>
        </section>

        <div id="products" className="wrap guide-products">
          <section id="web-app" className="guide-product" aria-labelledby="web-title">
            <div className="guide-product-copy">
              <p className="guide-label"><Monitor aria-hidden="true" /> Web app</p>
              <h2 id="web-title">Find a doctor.</h2>
              <p>Compare doctors, specialties, and practices in your browser. Choose where you want to go and request an appointment.</p>
              <Action href={destinations.webApp}>Open web app</Action>
            </div>
            <div className="guide-preview guide-preview-web">
              <WebAppointmentPreview />
            </div>
          </section>

          <section id="patients" className="guide-product guide-mobile" aria-labelledby="patient-title">
            <div className="guide-product-copy">
              <p className="guide-label"><Smartphone aria-hidden="true" /> Mobile app</p>
              <h2 id="patient-title">Keep your visits close.</h2>
              <p>Find care on your phone and follow appointment requests in My Health.</p>
            </div>
            <div className="guide-preview guide-preview-mobile">
              <div
                className="feature-picker"
                role="tablist"
                aria-label="Explore the patient app"
              >
                {features.map(({ name, icon: Icon }, index) => (
                  <button
                    key={name}
                    role="tab"
                    id={`feature-tab-${index}`}
                    aria-selected={activeFeature === index}
                    aria-controls="feature-panel"
                    tabIndex={activeFeature === index ? 0 : -1}
                    onClick={() => setActiveFeature(index)}
                    onKeyDown={(event) => handleFeatureKey(event, index)}
                  >
                    <Icon size={19} aria-hidden="true" />
                    <span>{name}</span>
                  </button>
                ))}
              </div>
              <div
                className="feature-panel"
                id="feature-panel"
                role="tabpanel"
                aria-labelledby={`feature-tab-${activeFeature}`}
                tabIndex={0}
              >
                <div className="feature-copy">
                  <div key={feature.name} className="preview-enter">
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </div>
                  {destinations.playStore ? (
                    <Action href={destinations.playStore}>Get it on Google Play</Action>
                  ) : (
                    <Action onClick={() => openGetStarted("waitlist")}>
                      Join early access waitlist
                    </Action>
                  )}
                </div>
                <div className="feature-image">
                  <Phone screen={feature.image} alt={feature.alt} />
                </div>
              </div>
            </div>
          </section>

          <section id="organizations" className="guide-product" aria-labelledby="org-title">
            <div className="guide-product-copy">
              <p className="guide-label"><Hospital aria-hidden="true" /> Viruj ERP</p>
              <h2 id="org-title">Run the practice.</h2>
              <p>Review appointment requests in one queue, coordinate visits, and give staff access based on their role.</p>
              <div className="actions">
                <Action href="#contact">Request a demo</Action>
                <Action href={destinations.provider} secondary>Open ERP</Action>
              </div>
            </div>
            <div className="guide-preview guide-preview-erp">
              <ErpWorkspacePreview />
            </div>
          </section>
        </div>

        <section id="about" className="wrap guide-coverage" aria-labelledby="about-title">
          <div>
            <p className="guide-label"><MapPin aria-hidden="true" /> Coverage</p>
            <h2 id="about-title">Starting in Delhi NCR.</h2>
          </div>
          <div>
            <p>In-person appointment coverage focuses on Noida, Greater Noida, and Ghaziabad. Availability depends on the practice you choose.</p>
            <a href="#contact">Ask about your city</a>
          </div>
        </section>

        <section id="how-it-works" className="wrap guide-steps" aria-labelledby="how-title">
          <h2 id="how-title">How an appointment works</h2>
          <ol>
            <li>Find a doctor and choose a practice.</li>
            <li>Request a time and follow the status in My Health.</li>
            <li>Once confirmed, follow the practice’s check-in instructions.</li>
          </ol>
        </section>

        {/* FAQ SECTION */}
        <section
          className="faq-section wrap"
          id="faq"
          aria-labelledby="faq-title"
        >
          <SectionBlock>
            <h2 id="faq-title">Questions</h2>
          </SectionBlock>
          <SectionBlock className="faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <ChevronDown size={19} aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </SectionBlock>
        </section>

        {/* CONTACT SECTION WITH REAL ASYNC FORM SUBMISSION */}
        <section
          className="wrap contact-section"
          id="contact"
          aria-labelledby="contact-title"
        >
          <SectionBlock>
            <h2 id="contact-title">Contact Viruj</h2>
            <p>
              Early app access, a provider team demo, or questions about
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
          </SectionBlock>
          <SectionBlock>
            <form onSubmit={handleContactSubmit} className="contact-form">
              <fieldset>
                <legend>I’m interested in</legend>
                <div className="contact-choices">
                  {["App access", "Provider demo", "A question"].map((kind) => (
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
                    <>
                      Send message
                    </>
                  )}
                </button>
              )}
            </form>
          </SectionBlock>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="wrap footer-main">
          <div>
            <Brand />
            <p>Connected healthcare for patients, clinics, and doctors.</p>
          </div>
          <nav aria-label="Footer navigation">
            <div>
              <strong>Explore</strong>
              <a href="#web-app">Web app</a>
              <a href="#patients">Mobile app</a>
              <a href="#organizations">ERP</a>
              <a href="#about">About &amp; Coverage</a>
              <a href="#how-it-works">How it works</a>
            </div>
            <div>
              <strong>Get started</strong>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => openGetStarted("waitlist")}
              >
                Join waitlist
              </button>
              <a href="#contact">Ask for a demo</a>
              <a href={destinations.provider}>Provider workspace</a>
            </div>
            <div>
              <strong>Trust &amp; Legal</strong>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms">Terms of Use</Link>
              <a href="#faq">Questions</a>
            </div>
          </nav>
        </div>
        <div className="wrap footer-bottom">
          <span>
            © {new Date().getFullYear()} Viruj Health · Built for care in Noida,
            Greater Noida &amp; Ghaziabad.
          </span>
        </div>
      </footer>
    </div>
  );
}
