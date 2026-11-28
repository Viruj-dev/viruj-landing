"use client";

import { useEffect, useRef } from "react";
import { animate, motion, spring, useInView, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";

const STEPS = ["Find a doctor", "Request a visit", "Approved"];
const TIMING = { request: 1.8, approval: 3.8, complete: 4.6, reset: 5.8, loop: 6.5, travel: 0.56, draw: 0.28 };
const CHECK = "M6 12l4 4 8-8";
const PLUS = "M12 7v10M7 12h10";

function JourneyStep({ label, index, time }: { label: string; index: number; time: MotionValue<number> }) {
  const milestone = [TIMING.request, TIMING.approval, TIMING.complete][index];
  const draw = useTransform(time, [milestone, milestone + TIMING.draw, TIMING.reset, TIMING.loop], [0, 1, 1, 0]);

  return (
    <li className="relative flex min-w-0 flex-col items-center gap-2">
      <span className="relative grid size-9 place-items-center rounded-full border border-[var(--journey-border)] bg-[var(--paper)]">
        <motion.span
          className={`absolute inset-0 rounded-full ${index === 2 ? "bg-[#8b1a1a]" : "bg-[var(--soft)]"}`}
          style={{ scale: draw }}
        />
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className={`relative ${index === 2 ? "text-white" : "text-[color:var(--cta-accent)]"}`}>
          <motion.path d={CHECK} pathLength={draw} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="px-1 text-[13px] font-semibold leading-tight text-[var(--ink)] sm:text-sm">{label}</span>
    </li>
  );
}

export function JourneyAnimation() {
  const track = useRef<HTMLDivElement>(null);
  const visible = useInView(track);
  const reducedMotion = useReducedMotion();
  const time = useMotionValue(TIMING.complete + TIMING.draw);
  const playback = useRef<ReturnType<typeof animate> | null>(null);
  const position = useTransform(time, (seconds) => {
    if (seconds < TIMING.request) return 0;
    if (seconds >= TIMING.reset) return 100 * Math.max(0, 1 - (seconds - TIMING.reset) / (TIMING.loop - TIMING.reset));

    const secondLeg = seconds >= TIMING.approval;
    const elapsed = seconds - (secondLeg ? TIMING.approval : TIMING.request);
    const slide = elapsed >= TIMING.travel ? 50 : spring({ keyframes: [0, 50], stiffness: 260, damping: 24 }).next(elapsed * 1000).value;
    return Math.min(100, (secondLeg ? 50 : 0) + slide);
  });
  const markerX = useTransform(position, (value) => `${value}%`);
  const progress = useTransform(position, (value) => value / 100);
  const markerScale = useTransform(
    time,
    [TIMING.approval + TIMING.travel, TIMING.complete + TIMING.draw, TIMING.loop - 0.16, TIMING.loop],
    [1, 0, 0, 1],
  );

  useEffect(() => {
    if (reducedMotion) {
      playback.current?.stop();
      playback.current = null;
      time.set(TIMING.complete + TIMING.draw);
      return;
    }
    if (!visible) {
      playback.current?.pause();
      return;
    }
    if (playback.current) {
      playback.current.play();
    } else {
      time.set(0);
      playback.current = animate(time, TIMING.loop, { duration: TIMING.loop, ease: "linear", repeat: Infinity });
    }
  }, [visible, reducedMotion, time]);

  useEffect(() => () => {
    playback.current?.stop();
    playback.current = null;
  }, []);

  return (
    <div ref={track} className="relative" aria-hidden="true">
      <div className="absolute left-[calc(100%/6)] right-[calc(100%/6)] top-[17px] h-0.5 bg-[var(--journey-border)]">
        <motion.span className="block h-full origin-left bg-[var(--cta-accent)]" style={{ scaleX: progress }} />
      </div>
      <ol className="relative m-0 grid list-none grid-cols-3 p-0">
        {STEPS.map((label, index) => <JourneyStep key={label} label={label} index={index} time={time} />)}
      </ol>
      <motion.div className="pointer-events-none absolute left-[calc(100%/6)] top-0 w-2/3" style={{ x: markerX }}>
        <span className="absolute left-0 top-0 -translate-x-1/2">
          <motion.span className="grid size-9 place-items-center rounded-full border border-[var(--cta-accent)] bg-[var(--paper)] text-[color:var(--cta-accent)]" style={{ scale: markerScale }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d={PLUS} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </motion.span>
        </span>
      </motion.div>
    </div>
  );
}
