import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import PatientEntry from "@/components/PatientEntry";
import { careCities } from "@/data/care-cities";

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return careCities.map(({ slug }) => ({ city: slug }));
}

async function getCity(params: Props["params"]) {
  const { city } = await params;
  const result = careCities.find(({ slug }) => slug === city);
  if (!result) notFound();
  return result;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, name } = await getCity(params);
  const title = `Find doctors in ${name}`;
  const description = `Find out how to browse local doctors and request a clinic visit in ${name} using the Viruj Health web app on your phone.`;
  const url = `/doctors/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | Viruj Health`, description, url },
  };
}

export default async function CityPage({ params }: Props) {
  const city = await getCity(params);
  return (
    <SiteShell>
      <article className="wrap site-content care-guide">
        <header>
          <h1>Find doctors in {city.name}</h1>
          <p>{city.intro}</p>
          <PatientEntry />
        </header>
        <section aria-labelledby="request-title">
          <h2 id="request-title">How to request a visit</h2>
          <ol>
            <li>Open Viruj in your phone’s browser and choose {city.name}.</li>
            <li>Search by specialty or practice. Review the clinic address and consultation fee if listed.</li>
            <li>Send a visit request. Wait for the care team to confirm before travelling.</li>
          </ol>
          <p>{city.tip}</p>
        </section>
        <nav aria-label="Other supported cities">
          <h2>Looking in another city?</h2>
          <ul className="care-city-links">
            {careCities.filter(({ slug }) => slug !== city.slug).map(({ slug, name }) => (
              <li key={slug}><Link href={`/doctors/${slug}`}>Doctors in {name}</Link></li>
            ))}
          </ul>
        </nav>
      </article>
    </SiteShell>
  );
}
