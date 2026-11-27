import type { Metadata } from "next";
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

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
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
  return (
    <div className="wrap site-content">
      <header className="site-content-intro">
        <h1>Viruj products</h1>
        <p>Tools for patients and the teams that care for them.</p>
      </header>
      <div className="site-product-list">
        <section>
          <h2>Web app</h2>
          <p>Browse local providers and request appointments from your browser.</p>
          <a className="site-content-link" href={destinations.webApp}>Open the web app</a>
        </section>
        <section>
          <h2>Mobile app</h2>
          <p>Follow appointments and find past visits, prescriptions, and lab reports in My Health.</p>
          <AppStoreBadges />
        </section>
        <section>
          <h2>Viruj ERP</h2>
          <p>Review appointment requests and manage visits in a shared workspace for care teams.</p>
          <a className="site-content-link" href={destinations.provider}>Provider login</a>
          <Link className="site-content-link" href="/contact">Request a demo</Link>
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
        <p>Viruj Health connects patient tools with a workspace for doctors, clinics, and hospitals. We focus on the work that happens around a visit, from finding a provider to keeping track of appointments and records.</p>
      </section>
      <section className="site-prose" id="founders">
        <h2>Founders</h2>
        <p>The idea behind Viruj was to make it easier for patients and care teams to keep track of the same visit. Read more about the problem that shaped the product in our story.</p>
        <Link className="site-content-link" href="/story">Read our story</Link>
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
        <p>A visit can start with a search, turn into a phone call, and end with a prescription saved somewhere you may have trouble finding later. At the clinic, that same visit might begin as a message that reception still needs to confirm.</p>
        <h2>One appointment, two sides</h2>
        <p>Patients need to know where to go and whether the visit is confirmed. Care teams need a clear place to see and respond to requests. Viruj connects both sides of that exchange.</p>
        <h2>Care continues after check-in</h2>
        <p>What happens after a visit matters too. Having past appointments, prescriptions, and lab reports in My Health gives patients a place to return to when they need that information again.</p>
      </div>
    </article>
  );
}

export default async function SitePage({ params }: PageProps) {
  const { slug } = await params;

  switch (slug) {
    case "product":
      return <SiteShell><ProductPage /></SiteShell>;
    case "about":
      return <SiteShell><AboutPage /></SiteShell>;
    case "story":
      return <SiteShell><StoryPage /></SiteShell>;
    case "contact":
      return <SiteShell><ContactSection heading="h1" /></SiteShell>;
    default:
      notFound();
  }
}
