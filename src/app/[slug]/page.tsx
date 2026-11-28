import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AppStoreBadges from "@/components/AppStoreBadges";
import ContactSection from "@/components/ContactSection";
import SiteShell from "@/components/SiteShell";
import { destinations } from "@/data/destinations";
import { sitePages } from "@/data/site-pages";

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
        <section className="site-product-row">
          <div className="site-product-copy">
            <h2>Web app</h2>
            <p>Browse local providers and request appointments from your browser.</p>
            <ul className="site-product-features">
              <li>Explore doctors by specialty and practice</li>
              <li>Check consultation fees when listed</li>
              <li>Send a visit request for the care team to review</li>
            </ul>
            <a className="site-content-link" href={destinations.webApp}>
              Open the web app
            </a>
          </div>
          <Image
            className="site-product-art"
            src="/images/product-web.webp"
            alt="A patient browsing doctor profiles and appointment dates on a laptop"
            width={960}
            height={640}
            sizes={illustrationSizes}
          />
        </section>
        <section className="site-product-row site-product-row-reversed">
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
        </section>
        <section className="site-product-row">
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
        </section>
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="wrap site-content">
      <header className="site-content-intro">
        <h1>About Viruj</h1>
        <nav className="site-section-nav" aria-label="On this page">
          <a href="#company">Company</a>
          <a href="#founders">Founders</a>
        </nav>
      </header>
      <section className="site-prose" id="company">
        <h2>The company</h2>
        <p>
          Viruj Health connects patient tools with a workspace for doctors,
          clinics, and hospitals. We focus on the work that happens around a
          visit, from finding a provider to keeping track of appointments and
          records.
        </p>
      </section>
      <section className="site-prose" id="founders">
        <h2>Founders</h2>
        <p>
          The idea behind Viruj was to make it easier for patients and care
          teams to keep track of the same visit. Read more about the problem
          that shaped the product in our story.
        </p>
        <Link className="site-content-link" href="/story">
          Read our story
        </Link>
      </section>
    </div>
  );
}

function StoryPage() {
  return (
    <article className="wrap site-content">
      <header className="site-content-intro">
        <p className="eyebrow">Our story</p>
        <h1>Why we started Viruj</h1>
      </header>
      <div className="site-prose">
        <p>
          A visit can start with a search, turn into a phone call, and end with
          a prescription saved somewhere you may have trouble finding later. At
          the clinic, that same visit might begin as a message that reception
          still needs to confirm.
        </p>
        <h2>One appointment, two sides</h2>
        <p>
          Patients need to know where to go and whether the visit is confirmed.
          Care teams need a clear place to see and respond to requests. Viruj
          connects both sides of that exchange.
        </p>
        <h2>Care continues after check-in</h2>
        <p>
          What happens after a visit matters too. Having past appointments,
          prescriptions, and lab reports in My Health gives patients a place to
          return to when they need that information again.
        </p>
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
        <SiteShell>
          <ContactSection heading="h1" />
        </SiteShell>
      );
    default:
      notFound();
  }
}
