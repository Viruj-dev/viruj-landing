"use client";

import { motion, useReducedMotion, type MotionProps } from "framer-motion";
import type { ReactNode } from "react";

const easeOut = [0.22, 1, 0.36, 1] as const;

export function useLandingReveal(enabled = true) {
  const reducedMotion = useReducedMotion();

  return (delay = 0, distance = 18): MotionProps => {
    if (!enabled || reducedMotion) return {};

    // Keep the server-rendered content visible before the reveal can run.
    return {
      initial: false,
      whileInView: {
        opacity: [0.72, 1],
        y: [distance, 0],
        transition: { delay, duration: 0.56, ease: easeOut },
      },
      viewport: { once: true, amount: "some" },
    };
  };
}

export function SiteReveal({
  as,
  children,
  className,
  id,
  delay,
}: {
  as: "header" | "section" | "h1" | "h2" | "p";
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}) {
  const reveal = useLandingReveal();
  const Element = motion[as];
  return <Element id={id} className={className} {...reveal(delay)}>{children}</Element>;
}
