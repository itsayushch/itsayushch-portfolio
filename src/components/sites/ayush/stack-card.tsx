"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

/** Vertical gap between cards in the page flow, before they stack. */
const GAP = 32;
/** How much of each buried card's top edge stays visible. */
const PEEK = 14;
/** Preferred distance from the top of the screen to the first pinned card. */
const PIN_TOP = 104;
const BOTTOM_MARGIN = 16;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

type StackCardProps = {
  index: number;
  total: number;
  className?: string;
  /** Cover art; drifts and settles as the card arrives. */
  media: ReactNode;
  mediaClassName?: string;
  children: ReactNode;
};

/**
 * One card of a scroll-driven stack. It tilts up into place as it arrives, pins, then
 * shrinks back and dims as later cards land on top. Everything follows the scroll position
 * directly, so it reverses cleanly when scrolling up.
 */
export function StackCard({ index, total, className, media, mediaClassName, children }: StackCardProps) {
  const reduce = useReducedMotion();
  const marker = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const start = useMotionValue(Number.POSITIVE_INFINITY); // the card's own place in the page
  const height = useMotionValue(600);
  const viewport = useMotionValue(900);
  const top = useMotionValue(PIN_TOP + index * PEEK);

  useEffect(() => {
    const measure = () => {
      if (!marker.current || !card.current) return;
      const h = card.current.offsetHeight;
      const vh = window.innerHeight;
      // Pin higher on short screens, so a card's buttons are always reachable before it is covered.
      const base = Math.min(PIN_TOP, vh - h - BOTTOM_MARGIN - (total - 1) * PEEK);
      start.set(marker.current.getBoundingClientRect().bottom + window.scrollY);
      height.set(h);
      viewport.set(vh);
      top.set(base + index * PEEK);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    if (card.current) observer.observe(card.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [height, index, start, top, total, viewport]);

  /** 0 when the card enters the bottom of the screen, 1 when it pins. */
  const enter = useTransform([scrollY, start, viewport, top], ([y, s, vh, t]: number[]) =>
    clamp((y - (s - vh)) / (vh - t), 0, 1),
  );
  /** How many cards have landed on top of this one (fractional while one is arriving). */
  const depth = useTransform([scrollY, start, height, top], ([y, s, h, t]: number[]) =>
    clamp((y - (s - t)) / (h + GAP), 0, total - 1 - index),
  );

  const scale = useTransform([enter, depth], ([e, d]: number[]) => 0.92 + 0.08 * e - 0.045 * d);
  const rotateX = useTransform(enter, [0, 1], [-14, 0]);
  const dim = useTransform(depth, [0, 1, 3], [0, 0.5, 0.75]);
  const mediaScale = useTransform(enter, [0, 1], [1.22, 1]);
  const mediaY = useTransform(enter, [0, 1], ["-7%", "0%"]);

  return (
    <>
      {/* The gap sits before the card, not in its margin: a sticky card's margin would make it unpin early. */}
      <div ref={marker} aria-hidden style={{ height: index > 0 ? GAP : 0 }} />
      <motion.div
        ref={card}
        className="sticky w-full"
        style={{ top }}
      >
        <motion.article
          className={className}
          style={reduce ? undefined : { scale, rotateX, transformPerspective: 1400, transformOrigin: "50% 0%" }}
        >
          <div className={mediaClassName}>
            <motion.div className="absolute inset-0" style={reduce ? undefined : { scale: mediaScale, y: mediaY }}>
              {media}
            </motion.div>
          </div>
          {children}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] bg-ink"
            style={{ opacity: reduce ? 0 : dim }}
          />
        </motion.article>
      </motion.div>
    </>
  );
}
