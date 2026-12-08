"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Hospital, Menu, QrCode, Smartphone, X } from "lucide-react";
import AppStoreBadges from "@/components/AppStoreBadges";
import ThemeToggle from "@/components/ThemeToggle";
import { useLandingReveal } from "@/components/landing-motion";
import { careCities } from "@/data/care-cities";
import { destinations } from "@/data/destinations";
import { sitePages } from "@/data/site-pages";

const easeOut = [0.22, 1, 0.36, 1] as const;
const headerLinks = [{ href: "/", label: "Home" }, ...sitePages] as const;

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Viruj Health home">
      <Image src="/brand/logo.png" alt="" width={40} height={40} />
      <span className="brand-name">VIRUJ Health</span>
    </Link>
  );
}

export default function SiteShell({
  children,
  showFooter = true,
}: {
  children: ReactNode;
  showFooter?: boolean;
}) {
  const startDialog = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const reveal = useLandingReveal();
  const reducedMotion = useReducedMotion();

  function openGetStarted() {
    setMenuOpen(false);
    startDialog.current?.showModal();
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
        <motion.div className="wrap header-inner" {...reveal(0, -8)}>
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {headerLinks.map(({ href, label }) => (
              <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <ThemeToggle />
            <motion.button
              className="action action-primary header-get-started-btn"
              type="button"
              aria-label="Get started"
              aria-haspopup="dialog"
              onClick={openGetStarted}
              whileTap={reducedMotion ? undefined : { scale: 0.96 }}
            >
              <span className="header-btn-text">Get started</span>
            </motion.button>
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
        </motion.div>
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              className="mobile-nav wrap"
              id="mobile-menu"
              aria-label="Mobile navigation"
              initial={reducedMotion ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: reducedMotion ? 0 : 0.18, ease: easeOut }}
            >
              {headerLinks.map(({ href, label }) => (
                <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setMenuOpen(false)}>
                  {label}
                </Link>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Get Started Dialog */}
      <dialog
        ref={startDialog}
        className="start-dialog"
        data-view="select"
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

          <h2 id="start-dialog-title">Get started</h2>
          <div className="start-dialog-choices">
            <Link href="/find-care" className="start-dialog-choice" onClick={() => startDialog.current?.close()}>
              <span className="choice-icon">
                <QrCode size={18} aria-hidden="true" />
              </span>
              <span>
                <strong>Find a doctor</strong>
                <small>Open the patient web app on your phone</small>
              </span>
            </Link>
            <div className="start-dialog-choice">
              <span className="choice-icon">
                <Smartphone size={18} aria-hidden="true" />
              </span>
              <div>
                <strong>Mobile app</strong>
                <AppStoreBadges />
              </div>
            </div>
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
        </div>
      </dialog>

      <main id="main">
        {children}
      </main>
      {showFooter && (
        <footer className="site-footer">
          <div className="wrap footer-main">
            <motion.div {...reveal(0, 12)}>
              <Brand />
              <p>Connected healthcare for patients, clinics, and doctors.</p>
            </motion.div>
            <motion.nav aria-label="Footer navigation" {...reveal(0.08, 12)}>
              <div>
                <strong>Get started</strong>
                <Link href="/contact">Ask for a demo</Link>
                <a href={destinations.provider}>Provider workspace</a>
              </div>
              <div>
                <strong>Trust &amp; Legal</strong>
                <Link href="/privacy">Privacy Policy</Link>
                <Link href="/terms">Terms of Use</Link>
                <Link href="/#faq">Questions</Link>
              </div>
              <div>
                <strong>Explore</strong>
                {careCities.map(({ slug, name }) => (
                  <Link key={slug} href={`/doctors/${slug}`}>Doctors in {name}</Link>
                ))}
                {sitePages.map(({ href, label }) => (
                  <Link key={href} href={href}>{label}</Link>
                ))}
              </div>
            </motion.nav>
          </div>
          <motion.div className="wrap footer-bottom" {...reveal(0, 8)}>
            <span>
              © {new Date().getFullYear()} Viruj Health · Built for care in Noida,
              Greater Noida &amp; Ghaziabad.
            </span>
          </motion.div>
        </footer>
      )}
    </div>
  );
}
