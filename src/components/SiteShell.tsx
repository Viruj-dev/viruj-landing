"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Hospital, Menu, Monitor, Smartphone, X } from "lucide-react";
import AppStoreBadges from "@/components/AppStoreBadges";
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
}: {
  children: ReactNode;
}) {
  const startDialog = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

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
        <div className="wrap header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {headerLinks.map(({ href, label }) => (
              <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="action action-primary header-get-started-btn"
              type="button"
              aria-label="Get started"
              aria-haspopup="dialog"
              onClick={openGetStarted}
            >
              <span className="header-btn-text">Get started</span>
            </button>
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
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              className="mobile-nav wrap"
              id="mobile-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: easeOut }}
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
            <a href={destinations.webApp} className="start-dialog-choice">
              <span className="choice-icon">
                <Monitor size={18} aria-hidden="true" />
              </span>
              <span>
                <strong>Web app</strong>
                <small>Find care in your browser</small>
              </span>
            </a>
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
      {/* FOOTER */}
      <footer className="site-footer">
        <div className="wrap footer-main">
          <div>
            <Brand />
            <p>Connected healthcare for patients, clinics, and doctors.</p>
          </div>
          <nav aria-label="Footer navigation">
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
              {sitePages.map(({ href, label }) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </div>
          </nav>
        </div>
        <div className="wrap footer-bottom">
          <span>
            © {new Date().getFullYear()} Viruj Health · Built for care in Noida,
            Greater Noida &amp; Ghaziabad.
          </span>
        </div>
      </footer>
    </div>
  );
}
