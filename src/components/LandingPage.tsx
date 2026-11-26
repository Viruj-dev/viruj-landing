"use client";

import {
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Bell,
  Bone,
  BriefcaseMedical,
  CalendarDays,
  Check,
  ChevronDown,
  ClipboardList,
  Ear,
  FlaskConical,
  FolderClosed,
  Hand,
  HeartPulse,
  Hospital,
  Monitor,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Search,
  ScanLine,
  Smile,
  Smartphone,
  Sparkles,
  Venus,
  X,
} from "lucide-react";
import {
  ErpWorkspacePreview,
  WebAppointmentPreview,
} from "@/components/ProductPreviews";
import { destinations } from "@/data/destinations";

const tabletServices = [
  { label: "Doctors", Icon: BriefcaseMedical },
  { label: "Hospitals", Icon: Hospital },
  { label: "Clinics", Icon: Activity },
  { label: "Lab Tests", Icon: FlaskConical },
  { label: "Scans", Icon: ScanLine },
  { label: "Records", Icon: FolderClosed },
];

const tabletSpecialties = [
  { label: "General Care", Icon: BriefcaseMedical },
  { label: "Heart Care", Icon: HeartPulse },
  { label: "Women’s Care", Icon: Venus },
  { label: "Bone & Joint", Icon: Bone },
  { label: "Skin Care", Icon: Hand },
  { label: "ENT", Icon: Ear },
  { label: "Dental Care", Icon: Smile },
  { label: "Diagnostics", Icon: FlaskConical },
];

function trackIntroPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === "touch") return;

  const intro = event.currentTarget;
  const bounds = intro.getBoundingClientRect();
  intro.style.setProperty(
    "--intro-pointer-x",
    `${event.clientX - bounds.left}px`,
  );
  intro.style.setProperty(
    "--intro-pointer-y",
    `${event.clientY - bounds.top}px`,
  );
}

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
      <Image src="/brand/logo.png" alt="" width={40} height={40} />
      <span className="brand-name">VIRUJ Health</span>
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
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? (
                <X aria-hidden="true" />
              ) : (
                <Menu aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              className="mobile-nav wrap"
              id="mobile-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: easeOut }}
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
        data-view={dialogView}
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
              <h2 id="start-dialog-title">Get started</h2>
              <div className="start-dialog-choices">
                <a href={destinations.webApp} className="start-dialog-choice">
                  <span className="choice-icon">
                    <Monitor size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <strong>Web app</strong>
                    <small>Find care in your browser</small>
                  </span>
                </a>
                {destinations.playStore ? (
                  <a
                    href={destinations.playStore}
                    className="start-dialog-choice"
                  >
                    <span className="choice-icon">
                      <Smartphone size={18} aria-hidden="true" />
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
                      <Smartphone size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <strong>Mobile app</strong>
                      <small>Join early access waitlist</small>
                    </span>
                  </button>
                )}
                <a href={destinations.provider} className="start-dialog-choice">
                  <span className="choice-icon">
                    <Hospital size={18} aria-hidden="true" />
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
                    <>Get Early Access</>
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
        <section
          className="guide-intro wrap"
          aria-labelledby="hero-title"
          onPointerMove={trackIntroPointer}
        >
          <div className="guide-hero-copy">
            <h1 id="hero-title">
              From search <span>to check-in.</span>
            </h1>
            <p>
              Patients can find care and track their visits. Care teams can
              review requests and manage appointments in one workspace.
            </p>
          </div>
          <figure className="guide-macbook">
            <div className="guide-device-stage">
              <div
                className="guide-hero-tablet"
                role="img"
                aria-label="Viruj Home preview on a tablet with location, search, and care specialties"
              >
                <span className="guide-device-notch" aria-hidden="true" />
                <div className="guide-tablet-screen" aria-hidden="true">
                  <div className="guide-tablet-header">
                    <div className="guide-tablet-greeting">
                      <strong>Welcome back</strong>
                      <Bell />
                    </div>
                    <div className="guide-tablet-location">
                      <MapPin /> Ghaziabad <ChevronDown />
                    </div>
                    <div className="guide-tablet-search">
                      <Search /> Search doctors, tests, clinics
                    </div>
                    <ul className="guide-tablet-services">
                      {tabletServices.map(({ label, Icon }) => (
                        <li key={label}>
                          <Icon />
                          {label}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="guide-tablet-content">
                    <strong className="guide-tablet-title">
                      Let’s find your doctor
                    </strong>
                    <ul className="guide-tablet-specialties">
                      {tabletSpecialties.map(({ label, Icon }) => (
                        <li key={label}>
                          <span>
                            <Icon />
                          </span>
                          {label}
                        </li>
                      ))}
                    </ul>
                    <span className="guide-tablet-departments">
                      More departments · 53 <ChevronDown />
                    </span>
                  </div>
                </div>
              </div>
              <div className="guide-hero-laptop">
                <div className="guide-macbook-display">
                  <div className="guide-macbook-screen">
                    <Image
                      src="/screens/erp-workspace.svg"
                      alt="Viruj ERP demo appointment inbox with sample requests awaiting review"
                      width={1200}
                      height={760}
                      sizes="(min-width: 1500px) 940px, 72vw"
                      priority
                    />
                  </div>
                  <span className="guide-macbook-wordmark" aria-hidden="true">
                    MacBook Pro
                  </span>
                </div>
                <div className="guide-macbook-base" aria-hidden="true" />
              </div>
              <div className="phone guide-hero-phone">
                <Image
                  src="/screens/mobile/hero-home.png"
                  alt="Viruj Home screen with doctor search, care services, and specialty shortcuts"
                  width={720}
                  height={1600}
                  sizes="(min-width: 1200px) 168px, 15vw"
                />
                <span className="guide-device-notch" aria-hidden="true" />
              </div>
            </div>
          </figure>
        </section>

        <section
          id="how-it-works"
          className="wrap guide-steps"
          aria-labelledby="how-title"
        >
          <div className="guide-steps-lead">
            <h2 id="how-title">
              Fixing the disconnect between patients and care.
            </h2>
            <figure className="guide-steps-visual">
              <Image
                src="/images/viruj-clinic-consultation.webp"
                alt="A patient and doctor speaking together during a calm clinic consultation"
                width={1200}
                height={800}
                sizes="(max-width: 760px) 100vw, 42vw"
              />
            </figure>
          </div>

          <div className="guide-steps-perspectives">
            <div className="guide-steps-perspective">
              <h3>For patients</h3>
              <p>
                Finding a doctor should be simple. But patients often have to
                search across different places, call clinics, and follow up just
                to know whether a visit is confirmed.
              </p>
            </div>
            <div className="guide-steps-perspective">
              <h3>For care teams</h3>
              <p>
                Care teams face the same disconnect from the other side.
                Requests arrive through calls and messages, while staff juggle
                appointments and everyday work across separate systems.
              </p>
            </div>
            <div className="guide-steps-perspective">
              <h3>Between visits</h3>
              <p>
                Prescriptions, lab reports, and past notes often stay scattered
                across clinics and folders, forcing patients to repeat their
                history at every new appointment.
              </p>
            </div>
            <div className="guide-steps-solution">
              <h3>Viruj brings the journey together.</h3>
              <p>
                Patients can find care, request a visit, and follow its status.
                Care teams can review requests and manage visits in one
                workspace.
              </p>
            </div>
          </div>
        </section>

        <section
          id="products"
          className="wrap guide-products"
          aria-labelledby="products-title"
        >
          <h2 id="products-title">Explore Viruj</h2>
          <section
            id="web-app"
            className="guide-product guide-web"
            aria-labelledby="web-title"
          >
            <div className="guide-product-copy">
              <p className="guide-label">
                <Monitor aria-hidden="true" /> Web app
              </p>
              <h3 id="web-title">Find a doctor</h3>
              <p>
                Compare specialties and practices, then request an appointment
                online.
              </p>
              <Action href={destinations.webApp}>Open web app</Action>
            </div>
            <div className="guide-preview">
              <WebAppointmentPreview />
            </div>
          </section>

          <section
            id="patients"
            className="guide-product guide-mobile"
            aria-labelledby="patient-title"
          >
            <div className="guide-product-copy">
              <p className="guide-label">
                <Smartphone aria-hidden="true" /> Mobile app
              </p>
              <h3 id="patient-title">Keep your visits close</h3>
              <p>
                Find care on your phone and follow appointment requests in My
                Health.
              </p>
              {destinations.playStore ? (
                <Action href={destinations.playStore}>
                  Get it on Google Play
                </Action>
              ) : (
                <Action onClick={() => openGetStarted("waitlist")}>
                  Join early access waitlist
                </Action>
              )}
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
                    <h4>{feature.title}</h4>
                    <p>{feature.text}</p>
                  </div>
                </div>
                <div className="feature-image">
                  <Phone screen={feature.image} alt={feature.alt} />
                </div>
              </div>
            </div>
          </section>

          <section
            id="organizations"
            className="guide-product guide-erp"
            aria-labelledby="org-title"
          >
            <div className="guide-product-copy">
              <p className="guide-label">
                <Hospital aria-hidden="true" /> Viruj ERP
              </p>
              <h3 id="org-title">Run your practice</h3>
              <p>
                Review appointment requests in one queue, coordinate visits, and
                give staff access based on their role.
              </p>
              <div className="actions">
                <Action href="#contact">Request a demo</Action>
                <Action href={destinations.provider} secondary>
                  Open ERP
                </Action>
              </div>
            </div>
            <div className="guide-preview guide-preview-erp">
              <ErpWorkspacePreview />
            </div>
          </section>
        </section>

        <section
          id="about"
          className="wrap guide-coverage"
          aria-labelledby="about-title"
        >
          <div>
            <p className="guide-label">
              <MapPin aria-hidden="true" /> Coverage
            </p>
            <h2 id="about-title">Starting in Delhi NCR.</h2>
          </div>
          <div>
            <p>
              In-person appointment coverage focuses on Noida, Greater Noida,
              and Ghaziabad. Availability depends on the practice you choose.
            </p>
            <a href="#contact">Ask about your city</a>
          </div>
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
                    <>Send message</>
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
