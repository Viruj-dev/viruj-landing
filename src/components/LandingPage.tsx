"use client";

import type { PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import landingCareOnPhoneImg from "../../public/images/landing-care-on-phone.webp";
import FeatureBento from "@/components/FeatureBento";
import { useLandingReveal } from "@/components/landing-motion";
import PatientEntry from "@/components/PatientEntry";
import SiteShell from "@/components/SiteShell";
import { CtaSection } from "@/components/sections/CtaSection";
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
    "Patients use Viruj to find care and request visits. Clinics and hospitals use Viruj ERP to review those requests and manage visits.",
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

export default function LandingPage() {
  const reveal = useLandingReveal();

  return (
    <SiteShell>
      <section
        className="guide-intro wrap"
        aria-labelledby="hero-title"
        onPointerMove={trackIntroPointer}
      >
        <div className="guide-hero-copy">
          <motion.h1 id="hero-title" {...reveal(0.04, 14)}>
            From search <span>to check-in.</span>
          </motion.h1>
          <motion.p {...reveal(0.12, 14)}>
            Patients can find care and track their visits. Care teams can review
            requests and manage appointments in one workspace.
          </motion.p>
          <PatientEntry />
        </div>
        <figure className="guide-macbook">
          <div className="guide-device-stage">
            <motion.div
              className="guide-hero-tablet"
              {...reveal(0.24, 24)}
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
            </motion.div>
            <motion.div className="guide-hero-laptop" {...reveal(0.16, 28)}>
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
            </motion.div>
            <motion.div
              className="phone guide-hero-phone"
              {...reveal(0.32, 24)}
            >
              <Image
                src="/screens/mobile/hero-home.png"
                alt="Viruj Home screen with doctor search, care services, and specialty shortcuts"
                width={720}
                height={1600}
                sizes="(min-width: 1200px) 168px, 15vw"
              />
              <span className="guide-device-notch" aria-hidden="true" />
            </motion.div>
          </div>
        </figure>
      </section>

      <section
        id="how-it-works"
        className="wrap guide-steps"
        aria-labelledby="how-title"
      >
        <div className="guide-steps-lead">
          <motion.div className="guide-steps-summary" {...reveal()}>
            <h2 id="how-title">How Viruj works</h2>
            <p>
              Patients find care, request a visit, and track its status. Care
              teams review requests and manage appointments in Viruj ERP.
            </p>
          </motion.div>
          <motion.figure className="guide-steps-visual" {...reveal(0.14, 22)}>
            <Image
              src={landingCareOnPhoneImg}
              alt=""
              width={920}
              height={695}
              sizes="(max-width: 760px) 100vw, 42vw"
            />
          </motion.figure>
        </div>

        <div className="guide-steps-perspectives">
          <motion.div className="guide-steps-perspective" {...reveal(0.06)}>
            <h3>For patients</h3>
            <p suppressHydrationWarning>
              Finding a doctor should be simple. But patients often have to
              search across different places, call clinics, and follow up just
              to know whether a visit is confirmed.
            </p>
          </motion.div>
          <motion.div className="guide-steps-perspective" {...reveal(0.12)}>
            <h3>For care teams</h3>
            <p suppressHydrationWarning>
              Care teams face the same disconnect from the other side. Requests
              arrive through calls and messages, while staff juggle appointments
              and everyday work across separate systems.
            </p>
          </motion.div>
          <motion.div className="guide-steps-perspective" {...reveal(0.18)}>
            <h3>Between visits</h3>
            <p suppressHydrationWarning>
              Prescriptions, lab reports, and past notes often stay scattered
              across clinics and folders, forcing patients to repeat their
              history at every new appointment.
            </p>
          </motion.div>
          <motion.figure className="guide-founder-line" {...reveal(0.12, 12)}>
            <blockquote>
              <p>&ldquo;Your next visit should build on the last.&rdquo;</p>
            </blockquote>
            <figcaption>From the founder of Viruj</figcaption>
          </motion.figure>
        </div>
      </section>

      <section
        className="wrap guide-focus"
        id="our-focus"
        aria-labelledby="focus-title"
      >
        <div className="guide-focus-copy">
          <motion.p className="eyebrow" {...reveal(0, 12)}>
            Our focus
          </motion.p>
          <motion.h2 id="focus-title" {...reveal(0.06)}>
            From requesting a visit to finding your records
          </motion.h2>
          <motion.p {...reveal(0.12)}>
            Viruj gives patients and care teams a shared way to manage
            appointment requests, then helps patients find their records when
            they need them again.
          </motion.p>
          <ol className="guide-focus-steps" role="list">
            <motion.li {...reveal(0.05, 12)}>
              <h3>Patients request a visit</h3>
              <p>
                Browse local doctors by specialty and practice in the web app.
              </p>
            </motion.li>
            <motion.li {...reveal(0.1, 12)}>
              <h3>Care teams confirm the appointment</h3>
              <p>
                Staff review requests in one queue in Viruj ERP, and patients
                can check the status of their visit.
              </p>
            </motion.li>
            <motion.li {...reveal(0.15, 12)}>
              <h3>Patients can find their records later</h3>
              <p>
                My Health in the mobile app brings past visits, prescriptions,
                and lab reports into one timeline.
              </p>
            </motion.li>
          </ol>
        </div>
        <motion.div {...reveal(0.12, 24)}>
          <Image
            className="guide-focus-art"
            src="/images/product-erp.webp"
            alt="A receptionist and clinician reviewing appointment requests together"
            width={960}
            height={640}
            sizes="(max-width: 760px) min(100vw, 440px), 46vw"
          />
        </motion.div>
      </section>

      <FeatureBento />

      {/* FAQ SECTION */}
      <section className="faq-section" id="faq" aria-labelledby="faq-title">
        <div className="wrap faq-inner">
          <motion.header className="faq-intro" {...reveal()}>
            <h2 id="faq-title">Questions about Viruj</h2>
            <p>
              Can’t find your answer?{" "}
              <Link className="faq-contact" href="/contact">
                Ask us a question
              </Link>
            </p>
          </motion.header>
          <motion.div className="faq-list" {...reveal(0.1, 16)}>
            {faqs.map(([question, answer], index) => (
              <details key={question} name="viruj-faq" open={index === 0}>
                <summary>
                  {question}
                  <ChevronDown size={18} aria-hidden="true" />
                </summary>
                <p suppressHydrationWarning>{answer}</p>
              </details>
            ))}
          </motion.div>
        </div>
      </section>

      <CtaSection />
    </SiteShell>
  );
}
