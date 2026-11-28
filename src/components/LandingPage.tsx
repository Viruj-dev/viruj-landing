"use client";

import type { PointerEvent, ReactNode } from "react";
import Image from "next/image";
import ContactSection from "@/components/ContactSection";
import FeatureBento from "@/components/FeatureBento";
import SiteShell from "@/components/SiteShell";
import {
  Activity,
  Bell,
  Bone,
  BriefcaseMedical,
  ChevronDown,
  Ear,
  FlaskConical,
  FolderClosed,
  Hand,
  HeartPulse,
  Hospital,
  MapPin,
  ScanLine,
  Search,
  Smile,
  Venus,
} from "lucide-react";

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

const faqs: Array<[string, string]> = [
  [
    "What is Viruj?",
    "Viruj connects a patient app with a workspace for care teams. Patients find care and request visits across departments and clinics. Providers manage those requests and their daily work seamlessly.",
  ],
  [
    "How do I get the app?",
    "The Viruj mobile app is coming soon to the App Store and Google Play.",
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

function SectionBlock({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

export default function LandingPage() {

  return (
    <SiteShell>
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
          <div className="guide-steps-summary">
            <h2 id="how-title">How Viruj works</h2>
            <p>
              Patients find care, request a visit, and track its status.
              Care teams review requests and manage appointments in Viruj ERP.
            </p>
          </div>
          <figure className="guide-steps-visual">
            <Image
              src="/images/landing-care-on-phone.webp"
              alt=""
              width={920}
              height={695}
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
          <figure className="guide-founder-line">
            <blockquote>
              <p>&ldquo;Your next visit should build on the last.&rdquo;</p>
            </blockquote>
            <figcaption>From the founder of Viruj</figcaption>
          </figure>
        </div>
      </section>

      <section
        className="wrap guide-focus"
        id="our-focus"
        aria-labelledby="focus-title"
      >
        <div className="guide-focus-copy">
          <p className="eyebrow">Our focus</p>
          <h2 id="focus-title">From requesting a visit to finding your records</h2>
          <p>
            Viruj gives patients and care teams a shared way to manage
            appointment requests, then helps patients find their records
            when they need them again.
          </p>
          <ol className="guide-focus-steps" role="list">
            <li>
              <h3>Patients request a visit</h3>
              <p>Browse local doctors by specialty and practice in the web app.</p>
            </li>
            <li>
              <h3>Care teams confirm the appointment</h3>
              <p>
                Staff review requests in one queue in Viruj ERP, and patients
                can check the status of their visit.
              </p>
            </li>
            <li>
              <h3>Patients can find their records later</h3>
              <p>
                My Health in the mobile app brings past visits,
                prescriptions, and lab reports into one timeline.
              </p>
            </li>
          </ol>
        </div>
        <Image
          className="guide-focus-art"
          src="/images/product-erp.webp"
          alt="A receptionist and clinician reviewing appointment requests together"
          width={960}
          height={640}
          sizes="(max-width: 760px) min(100vw, 440px), 46vw"
        />
      </section>

      <FeatureBento />

      {/* FAQ SECTION */}
      <section
        className="faq-section wrap"
        id="faq"
        aria-labelledby="faq-title"
      >
        <SectionBlock>
          <h2 id="faq-title">Questions</h2>
          <Image
            className="guide-faq-art"
            src="/images/landing-care-team.webp"
            alt=""
            width={1440}
            height={814}
            sizes="(max-width: 350px) 90vw, 320px"
          />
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

      <ContactSection />
    </SiteShell>
  );
}
