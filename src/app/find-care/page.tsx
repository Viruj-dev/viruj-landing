import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import { careCities } from "@/data/care-cities";
import { destinations } from "@/data/destinations";

export const metadata: Metadata = {
  title: "Find a doctor on your phone",
  description: "Open the Viruj Health patient web app in your phone’s browser to find a doctor and request a visit.",
  alternates: { canonical: "/find-care" },
  openGraph: { title: "Find a doctor on your phone | Viruj Health", url: "/find-care" },
};

export default function FindCarePage() {
  return (
    <SiteShell>
      <section className="wrap site-content care-guide" aria-labelledby="care-title">
        <header>
          <h1 id="care-title">Find a doctor on your phone</h1>
          <p>The Viruj patient web app currently works on phones. You don’t need to download anything.</p>
        </header>
        <div className="care-qr-panel">
          <Image src="/brand/patient-web-qr.svg" width={168} height={168} alt="" />
          <div>
            <h2>Scan to open Viruj</h2>
            <p>Scan this code with your phone’s camera, or type <strong>app.virujhealth.com</strong> in your phone’s browser.</p>
            <a href={destinations.webApp} className="action action-primary">Already on your phone? Open Viruj</a>
          </div>
        </div>
        <nav aria-label="Supported cities">
          <h2>Find care by city</h2>
          <ul className="care-city-links">
            {careCities.map(({ slug, name }) => (
              <li key={slug}><Link href={`/doctors/${slug}`}>Doctors in {name}</Link></li>
            ))}
          </ul>
        </nav>
      </section>
    </SiteShell>
  );
}
