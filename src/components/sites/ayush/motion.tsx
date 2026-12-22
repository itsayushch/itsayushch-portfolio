"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import type { ComponentProps, ReactNode } from "react";

/** Framer's default appear ease for this site. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
/** Framer's "ease in out" used by its loop effects. */
export const EASE_IN_OUT = [0.44, 0, 0.56, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Initial vertical offset in px (source uses 20–60). */
  y?: number;
  delay?: number;
} & Omit<ComponentProps<typeof motion.div>, "initial" | "whileInView" | "viewport" | "transition">;

/**
 * Framer "Appear" style effect: fades/slides in once when 15% of the element is in view.
 * Source settings: threshold .15, animate once, 0.9s, ease [.22,1,.36,1].
 */
export function Reveal({ children, className, y = 40, delay = 0, ...rest }: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

type TransformTarget = { opacity?: number; scale?: number; x?: number; y?: number };

/**
 * Framer "Scroll transform" with trigger `onScroll`: interpolates between two targets
 * using the *whole page* scroll progress (0 → 1), smoothed by a spring
 * (stiffness 140–160, damping 40, mass 1).
 */
export function usePageScrollTransform(
  from: TransformTarget,
  to: TransformTarget,
  stiffness = 160,
) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness, damping: 40, mass: 1 });
  const opacity = useTransform(progress, [0, 1], [from.opacity ?? 1, to.opacity ?? 1]);
  const scale = useTransform(progress, [0, 1], [from.scale ?? 1, to.scale ?? 1]);
  const x = useTransform(progress, [0, 1], [from.x ?? 0, to.x ?? 0]);
  const y = useTransform(progress, [0, 1], [from.y ?? 0, to.y ?? 0]);
  if (reduce) return { opacity };
  return { opacity, scale, x, y };
}

type ScrollTransformProps = {
  from: TransformTarget;
  to: TransformTarget;
  stiffness?: number;
  className?: string;
  children: ReactNode;
};

export function ScrollTransform({ from, to, stiffness, className, children }: ScrollTransformProps) {
  const style = usePageScrollTransform(from, to, stiffness);
  return (
    <motion.div className={className} style={style}>
      {children}
    </motion.div>
  );
}

/** Framer loop effect with `mirror` repeat type. */
export function loopTransition(duration: number, delay = 0) {
  return {
    duration,
    delay,
    ease: EASE_IN_OUT,
    repeat: Infinity,
    repeatType: "mirror" as const,
  };
}
