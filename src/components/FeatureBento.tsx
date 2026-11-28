"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { SiAppstore, SiGoogleplay } from "react-icons/si";
import { useLandingReveal } from "@/components/landing-motion";
import { destinations } from "@/data/destinations";
import styles from "./FeatureBento.module.css";

const DEMO_HANDOFF_MS = 400;

const communityStores = [
  { name: "App Store", url: destinations.appStore, Logo: SiAppstore, colorClass: "apple-store-logo" },
  { name: "Google Play", url: destinations.playStore, Logo: SiGoogleplay, colorClass: "google-play-logo" },
];

function Cursor({ className }: { className: string }) {
  return (
    <path
      className={className}
      d="M0 0v17l4-4 4 7 3-2-4-7 6-1Z"
      fill="#ffffff"
      stroke="#140c10"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  );
}

function CommunityDemo() {
  return (
    <svg viewBox="0 0 344 212" className={styles.demo} aria-hidden="true" focusable="false">
      <g>
        <g className={styles.secondPost}>
          <rect className={styles.card} x="18" y="121" width="322" height="60" rx="12" />
          <rect className={styles.card} x="31" y="133" width="32" height="32" rx="7" />
          <path className={styles.eventIcon} d="M40 144h14v12H40zm0 4h14m-11-7v5m8-5v5" />
          <text className={styles.eventType} x="73" y="145">Community event</text>
          <text className={styles.eventTitle} x="73" y="161">Health camp</text>
        </g>
        <g className={styles.firstPost}>
          <rect className={styles.card} x="1" y="8" width="336" height="138" rx="12" />
          <svg x="13" y="15" width="253" height="96" viewBox="28 526 320 121" overflow="hidden">
            <image href="/screens/mobile/community.jpg" width="390" height="844" className={styles.feedCrop} />
          </svg>
          <g className={styles.joinButton}>
            <rect className={styles.accent} x="13" y="113" width="66" height="25" rx="6" />
            <text className={styles.onAccent} x="46" y="129" textAnchor="middle">Join in</text>
          </g>
        </g>
        <Cursor className={styles.communityCursor} />
      </g>
    </svg>
  );
}

const categories = [
  { label: "Doctors", pinX: 289, pinY: 218 },
  { label: "Clinics", pinX: 454, pinY: 185 },
  { label: "Hospitals", pinX: 364, pinY: 275 },
  { label: "Labs", pinX: 489, pinY: 278 },
];

function NearbyDemo() {
  return (
    <>
      <svg viewBox="0 0 520 350" preserveAspectRatio="xMaxYMax slice" className={`${styles.demo} ${styles.mapCanvas}`} aria-hidden="true" focusable="false">
        <g transform="translate(0 56) scale(1 1.12)">
          <path className={styles.mapBlocks} d="M0 0h124l-18 58L0 42zm167 0h75l34 42-51 20-50-21zm168 0h57l-7 42-37 10zm104 0h81v47l-77 15-12-20zM0 133l86-3 26 33-28 63H0zm133-28 54 4 20 57-40 58-33-52zm102-8 49-23 37 58-37 48-32-21zm102 101 48-50 36 37-5 75h-79zm92-108 43-10 48 24v34l-34 4-57-29zM466 193l54-33v100h-65z" />
          <g className={styles.roads}>
            <path pathLength="1" d="M0 104c92-20 124-24 199 8s129 70 207 22 83-54 114-59" />
            <path pathLength="1" d="M103 0c23 64 88 79 143 59S333 23 397 62s92 68 123 65" />
            <path pathLength="1" d="M150 0c68 111-48 160-59 260" />
            <path pathLength="1" d="M316 0c-58 109 68 123 100 260" />
            <path pathLength="1" d="M439 0c-65 59-38 156 81 202" />
            <path pathLength="1" d="M0 227c83 32 127 13 206-33s103 38 208 27l106-14" />
          </g>
        </g>
        {categories.map(({ label, pinX, pinY }, index) => (
          <g key={label} transform={`translate(${pinX} ${pinY})`}>
            <g className={`${styles.mapPin} ${styles[`category${index}`]}`}>
              <g className={styles.pinSymbol}>
                <path d="M0 0c-3-5-9-10-9-16a9 9 0 0 1 18 0C9-10 3-5 0 0Z" />
                <circle cx="0" cy="-16" r="3" fill="#ffffff" />
              </g>
            </g>
          </g>
        ))}
        <g transform="translate(408 237)">
          <g className={styles.plusPin}>
            <path d="M0 0c-5-7-13-14-13-23a13 13 0 0 1 26 0C13-14 5-7 0 0Z" />
            <path d="M-5-23H5M0-28v10" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>
      </svg>
      <svg viewBox="0 0 254 26" className={`${styles.demo} ${styles.mapFilters}`} aria-hidden="true" focusable="false">
        {categories.map(({ label }, index) => (
          <g key={label} className={`${styles.mapChip} ${styles[`category${index}`]}`}>
            <rect x={1 + index * 64} y="1" width="59" height="24" rx="6" />
            <text x={30.5 + index * 64} y="17" textAnchor="middle">{label}</text>
          </g>
        ))}
      </svg>
    </>
  );
}

const healthEvents = ["Current request", "Upcoming appointment", "Past visit", "Prescription", "Report"];

function HealthDemo() {
  return (
    <svg viewBox="0 0 174 173" className={styles.demo} aria-hidden="true" focusable="false">
      <path className={styles.timeline} pathLength="1" d="M8 0v173" />
      {healthEvents.map((label, index) => (
        <g key={label} transform={`translate(0 ${3 + index * 29})`}>
          <g className={`${styles.healthEvent} ${styles[`event${index}`]}`}>
            <circle className={styles.healthDot} cx="8" cy="11" r="3.5" />
            <rect className={index === 0 ? styles.accent : styles.card} x="20" y="0" width={index === 1 ? 147 : index === 0 ? 107 : 88} height="22" rx="5" />
            <text className={index === 0 ? styles.onAccent : undefined} x="29" y="15">{label}</text>
          </g>
        </g>
      ))}
    </svg>
  );
}

function AiDemo() {
  return (
    <svg viewBox="22 0 300 192" className={styles.demo} aria-hidden="true" focusable="false">
      <g className={styles.aiMessage}>
        <rect className={styles.card} x="153" y="19" width="154" height="32" rx="10" />
        <text className={styles.aiTyped} x="168" y="39">Find a scan near me</text>
      </g>
      <g className={styles.aiTyping}>
        <rect className={styles.card} x="52" y="62" width="51" height="24" rx="10" />
        <circle cx="65" cy="74" r="2.5" />
        <circle cx="77" cy="74" r="2.5" />
        <circle cx="89" cy="74" r="2.5" />
      </g>
      <g className={styles.aiReply}>
        <rect className={styles.card} x="52" y="62" width="258" height="96" rx="10" />
        <text x="70" y="86">Scan request</text>
        <path className={styles.skeleton} d="M70 98h133" />
        <g className={styles.aiButton}>
          <rect className={styles.accent} x="70" y="115" width="117" height="27" rx="7" />
          <text className={styles.aiConfirm} x="128.5" y="132" textAnchor="middle">Confirm request</text>
          <text className={styles.aiSent} x="128.5" y="132" textAnchor="middle">Request sent</text>
        </g>
      </g>
      <rect className={styles.card} x="52" y="172" width="270" height="42" rx="10" />
      <text className={styles.composerText} x="69" y="187">Message Viruj AI…</text>
      <Cursor className={styles.aiCursor} />
    </svg>
  );
}

// Replace a Demo below with a decorative image of the corresponding real UI.
const features = [
  { id: "community", benefit: "Stay informed", title: "Community", copy: "Read updates from doctors and care teams, join conversations about everyday health, and find health camps.", Demo: CommunityDemo },
  { id: "nearby", benefit: "Find care fast", title: "Care near you", copy: "Find nearby doctors, clinics, hospitals, labs, and imaging centres in one directory.", Demo: NearbyDemo },
  { id: "health", benefit: "One timeline", title: "My Health", copy: "See past visits, prescriptions, and reports alongside current requests and upcoming appointments in one timeline.", Demo: HealthDemo },
  { id: "ai", benefit: "Book in chat", title: "Viruj AI", copy: "Ask about reports, prescriptions, and medicines. Get help finding a visit, test, or scan, then review and confirm the booking request in chat.", Demo: AiDemo },
] as const;

export default function FeatureBento() {
  const section = useRef<HTMLElement>(null);
  const reveal = useLandingReveal();

  useEffect(() => {
    const root = section.current;
    if (!root || typeof IntersectionObserver === "undefined" || typeof root.getAnimations !== "function") return;

    const tiles = [...root.querySelectorAll<HTMLElement>("[data-feature-tile]")];
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const visible = new Set<HTMLElement>();
    const played = new Set<HTMLElement>();
    let sectionInView = false;
    let active: HTMLElement | undefined;
    let handoff: number | undefined;
    let run = 0;

    function stop() {
      run++;
      window.clearTimeout(handoff);
      handoff = undefined;
      active?.removeAttribute("data-playing");
      active = undefined;
    }

    function playNext() {
      if (active || handoff !== undefined || !sectionInView || !motion.matches) return;
      const next = tiles.find((tile) => visible.has(tile) && !played.has(tile));
      if (next) play(next);
    }

    function play(tile: HTMLElement, trigger: "auto" | "hover" = "auto") {
      const demo = tile.querySelector<HTMLElement>(`.${styles.demoFrame}`);
      if (!demo) return;
      const restarting = active === tile;
      stop();
      // Flush the removal before reapplying the same CSS animations on hover.
      if (restarting) demo.getAnimations({ subtree: true });
      active = tile;
      played.add(tile);
      tile.dataset.playing = trigger;

      const currentRun = run;
      const animations = demo.getAnimations({ subtree: true });
      void Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
        if (currentRun !== run) return;
        stop();
        handoff = window.setTimeout(() => {
          handoff = undefined;
          playNext();
        }, DEMO_HANDOFF_MS);
      });
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === root) {
          sectionInView = entry.isIntersecting;
          if (!sectionInView) {
            played.clear();
            stop();
          }
          continue;
        }
        const tile = entry.target as HTMLElement;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
          visible.add(tile);
        } else {
          visible.delete(tile);
          if (active === tile) stop();
        }
      }
      playNext();
    }, { threshold: [0, 0.25] });

    function replay(event: PointerEvent) {
      const tile = event.currentTarget as HTMLElement;
      if (event.pointerType === "mouse" && sectionInView && visible.has(tile) && motion.matches) {
        play(tile, "hover");
      }
    }

    function updateMotion() {
      if (motion.matches) playNext();
      else stop();
    }

    observer.observe(root);
    for (const tile of tiles) {
      observer.observe(tile);
      tile.addEventListener("pointerenter", replay);
    }
    motion.addEventListener("change", updateMotion);

    return () => {
      observer.disconnect();
      for (const tile of tiles) tile.removeEventListener("pointerenter", replay);
      motion.removeEventListener("change", updateMotion);
      stop();
    };
  }, []);

  return (
    <section className={styles.section} id="key-features" aria-labelledby="features-title" ref={section}>
      <div className="wrap">
        <motion.h2 id="features-title" className={styles.heading} {...reveal()}>
          Find care. <span>Stay connected.</span>
        </motion.h2>
        <div className={styles.grid}>
          {features.map(({ id, benefit, title, copy, Demo }) => (
            <section
              key={id}
              className={`${styles.tile} ${styles[id]}`}
              aria-labelledby={`feature-${id}-title`}
              data-feature-tile
            >
              <motion.div className={styles.copy} {...reveal(0.06, 12)}>
                <span className={styles.benefit}>{benefit}</span>
                <h3 id={`feature-${id}-title`}>{title}</h3>
                <p>{copy}</p>
                {id === "community" && (
                  <details className={styles.tryCommunity}>
                    <summary>Try now</summary>
                    <ul aria-label="Viruj mobile app stores" role="list">
                      {communityStores.map(({ name, url, Logo, colorClass }) => {
                        const Store = url ? "a" : "span";
                        return (
                          <li key={name}>
                            <Store
                              className={`app-store-logo ${colorClass}`}
                              href={url || undefined}
                              role={url ? undefined : "img"}
                              aria-label={url ? name : `${name}, coming soon`}
                            >
                              <Logo size={22} aria-hidden="true" />
                            </Store>
                          </li>
                        );
                      })}
                    </ul>
                  </details>
                )}
              </motion.div>
              <div className={styles.demoFrame} aria-hidden="true">
                <Demo />
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
