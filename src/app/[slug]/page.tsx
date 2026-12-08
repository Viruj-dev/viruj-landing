import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AppStoreBadges from "@/components/AppStoreBadges";
import ContactSection from "@/components/ContactSection";
import SiteShell from "@/components/SiteShell";
import { SiteReveal } from "@/components/landing-motion";
import { destinations } from "@/data/destinations";
import { sitePages } from "@/data/site-pages";
import aboutStyles from "./about.module.css";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return sitePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = sitePages.find((entry) => entry.slug === slug);
  if (!page) notFound();

  return {
    title: page.label,
    alternates: { canonical: page.href },
    openGraph: { title: page.label + " | Viruj Health", url: page.href },
  };
}

function ProductPage() {
  const illustrationSizes =
    "(max-width: 640px) calc(100vw - 32px), (max-width: 760px) 600px, (max-width: 1250px) 48vw, 600px";

  return (
    <div className="wrap site-content site-product-page">
      <h1 className="sr-only">Viruj products</h1>
      <div className="site-product-list">
        <SiteReveal as="section" className="site-product-row">
          <div className="site-product-copy">
            <h2>Web app</h2>
            <p>Browse local providers and request appointments from your phone’s browser.</p>
            <ul className="site-product-features">
              <li>Explore doctors by specialty and practice</li>
              <li>Check consultation fees when listed</li>
              <li>Send a visit request for the care team to review</li>
            </ul>
            <Link className="site-content-link" href="/find-care">
              Open the web app on your phone
            </Link>
          </div>
          <Image
            className="site-product-art"
            src="/images/product-web.webp"
            alt="A patient browsing doctor profiles and appointment dates on a laptop"
            width={960}
            height={640}
            sizes={illustrationSizes}
          />
        </SiteReveal>
        <SiteReveal as="section" className="site-product-row site-product-row-reversed">
          <div className="site-product-copy">
            <h2>Mobile app</h2>
            <p>
              Follow appointments and find past visits, prescriptions, and lab
              reports in My Health.
            </p>
            <ul className="site-product-features">
              <li>Check the status of upcoming appointments</li>
              <li>Find past visits and health records in one timeline</li>
              <li>Keep prescriptions and lab reports close at hand</li>
            </ul>
            <AppStoreBadges />
          </div>
          <Image
            className="site-product-art"
            src="/images/product-mobile.webp"
            alt="A phone showing a timeline with a visit, a prescription, and a lab report"
            width={960}
            height={640}
            sizes={illustrationSizes}
          />
        </SiteReveal>
        <SiteReveal as="section" className="site-product-row">
          <div className="site-product-copy">
            <h2>Viruj ERP</h2>
            <p>
              Review appointment requests and manage visits in a shared workspace
              for care teams.
            </p>
            <ul className="site-product-features">
              <li>Review incoming appointment requests in one queue</li>
              <li>Confirm visits and coordinate the day’s appointments</li>
              <li>Give staff access based on their roles</li>
            </ul>
            <a className="site-content-link" href={destinations.provider}>
              Provider login
            </a>
          </div>
          <Image
            className="site-product-art"
            src="/images/product-erp.webp"
            alt="A receptionist and a clinician reviewing an appointment queue together"
            width={960}
            height={640}
            sizes={illustrationSizes}
          />
        </SiteReveal>
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <article className={aboutStyles.page}>
      <div className={aboutStyles.reading}>
        <h1>About Viruj</h1>
        <div className={aboutStyles.prose}>
        <p>
          Healthcare is part of the rhythm of everyday life. It begins in small
          moments: a question that has been on your mind, a recommendation from
          someone you trust, or the decision to finally make an appointment.
          From there, a single visit can involve searching for a doctor, checking
          availability, waiting for confirmation, and keeping track of the
          information you receive afterwards. Each step matters, yet it can be
          difficult to see how they fit together. Viruj Health was created to
          make that journey feel more connected and easier to navigate.
        </p>
        <p>
          We believe that finding care should begin with a clearer picture of
          the choices around you. Viruj helps people explore doctors and care
          providers, look through specialties and available details, and request
          an appointment. Once a request has been made, patients can follow its
          status as the care team reviews it. Knowing where a request stands
          helps turn an uncertain first step into a more understandable one.
        </p>
        <p>
          The journey continues long after an appointment is over. A prescription
          may be needed again weeks later, a lab report may help prepare for the
          next consultation, and a previous visit can provide context for a new
          conversation. My Health gives patients a place to find past visits and
          keep important health records together. Instead of having to remember
          where every document was saved, people can return to a timeline that
          helps them stay organized over time.
        </p>
        <p>
          Every patient journey also involves people working behind the scenes.
          Doctors, reception teams, clinics, and hospitals manage requests,
          schedules, and the many details that keep a day of care moving. Viruj
          gives care teams a shared workspace to review appointment requests and
          coordinate visits, with access suited to their roles and organization.
          By connecting the patient experience with the work of the care team,
          we hope to make the steps on both sides easier to follow.
        </p>
        <p>
          We also know that people often have questions before and after a
          visit. Viruj AI offers general health information and can help with
          visit preparation, giving people a starting point for conversations
          with their care providers. It is one part of a wider experience built
          around helping people find information, keep track of their care, and
          feel more prepared for the next step.
        </p>
        <p>
          Viruj began with the belief that the pieces of healthcare can work
          better together. We are focused on serving people and providers in
          Noida, Greater Noida, and Ghaziabad as we work toward reaching more
          communities. As we grow, we want to keep listening to the people who
          use Viruj and learning from the realities of their everyday lives.
          Our aim is to build an experience that makes room for both sides of
          care: the person looking for help and the people working to provide it.
        </p>
        <p>
          There is no single moment that defines a person’s health journey. It
          is made up of questions, appointments, decisions, records, and
          conversations that unfold over time. Viruj is here to help bring those
          moments together, so that when the next one comes, it is easier to
          know where to begin.
        </p>
        <Link className="site-content-link" href="/story">
          Read our story
        </Link>
        </div>
      </div>
    </article>
  );
}

function StoryPage() {
  return (
    <article className="wrap site-content">
      <SiteReveal as="header" className="site-content-intro">
        <p className="eyebrow">Our story</p>
        <h1>Why we started Viruj</h1>
      </SiteReveal>
      <div className="site-prose">
        <SiteReveal as="p" delay={0.06}>
          A visit can start with a search, turn into a phone call, and end with
          a prescription saved somewhere you may have trouble finding later. At
          the clinic, that same visit might begin as a message that reception
          still needs to confirm.
        </SiteReveal>
        <SiteReveal as="h2">One appointment, two sides</SiteReveal>
        <SiteReveal as="p" delay={0.06}>
          Patients need to know where to go and whether the visit is confirmed.
          Care teams need a clear place to see and respond to requests. Viruj
          connects both sides of that exchange.
        </SiteReveal>
        <SiteReveal as="h2">Care continues after check-in</SiteReveal>
        <SiteReveal as="p" delay={0.06}>
          What happens after a visit matters too. Having past appointments,
          prescriptions, and lab reports in My Health gives patients a place to
          return to when they need that information again.
        </SiteReveal>
      </div>
    </article>
  );
}

export default async function SitePage({ params }: PageProps) {
  const { slug } = await params;

  switch (slug) {
    case "product":
      return (
        <SiteShell>
          <ProductPage />
        </SiteShell>
      );
    case "about":
      return (
        <SiteShell>
          <AboutPage />
        </SiteShell>
      );
    case "story":
      return (
        <SiteShell>
          <StoryPage />
        </SiteShell>
      );
    case "contact":
      return (
        <SiteShell showFooter={false}>
          <ContactSection heading="h1" />
        </SiteShell>
      );
    default:
      notFound();
  }
}
