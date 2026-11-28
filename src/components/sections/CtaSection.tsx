"use client";

import { motion, useReducedMotion } from "framer-motion";
import { destinations } from "@/data/destinations";
import { JourneyAnimation } from "./JourneyAnimation";

const COPY = {
  label: "VIRUJ HEALTH",
  headline: ["Your care.", "All together."],
  subline: "Request a visit online, follow it in the app, or manage your practice with Viruj ERP.",
  primary: "Find a doctor",
  secondary: "For care teams",
};

const LINKS = {
  primary: destinations.webApp,
  secondary: destinations.provider,
};

const LINK_STYLES = "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-4 py-3 text-base font-semibold transition-colors motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8b1a1a]";

export function CtaSection() {
  const reducedMotion = useReducedMotion();
  const press = reducedMotion ? undefined : { scale: 0.97 };

  return (
    <section className="landing-cta border-t border-[var(--line)] px-4 py-14 text-center sm:px-8 sm:py-20" aria-labelledby="viruj-cta-title">
      <div className="mx-auto max-w-[880px]">
        <div>
          <p className="text-xs font-semibold tracking-[0.1em] text-[var(--muted)]">{COPY.label}</p>
          <h2 id="viruj-cta-title" className="mt-4 !text-[clamp(2.375rem,6vw,4.5rem)] !font-normal !leading-[1.05] !tracking-[-0.045em]">
            {COPY.headline[0]}{" "}
            <span className="inline-block text-[color:var(--cta-accent)]">{COPY.headline[1]}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-base leading-relaxed text-[var(--muted)] sm:text-lg">{COPY.subline}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <motion.a href={LINKS.primary} whileTap={press} className={`${LINK_STYLES} bg-[#8b1a1a] text-[#fff7f2] hover:bg-[#721515]`}>
              {COPY.primary}
            </motion.a>
            <motion.a href={LINKS.secondary} whileTap={press} className={`${LINK_STYLES} border border-[var(--line)] text-[var(--ink)] hover:bg-[var(--soft)]`}>
              {COPY.secondary}
            </motion.a>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-[536px] sm:mt-12">
          <JourneyAnimation />
        </div>
      </div>
    </section>
  );
}
