"use client";

import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from "motion/react";
import { Fragment, useEffect, useRef } from "react";
import { MARQUEE_ITEMS } from "./data";
import { Sparkle } from "./icons";

/** Framer Ticker settings from the source: velocity 70px/s, gap 40, hover modifier 30%. */
const VELOCITY = 70;
const HOVER_FACTOR = 0.3;
const GAP = 40;
const COPIES = 4;

function ItemSet() {
  return (
    <>
      {MARQUEE_ITEMS.map((item) => (
        <Fragment key={item}>
          <span className="shrink-0 text-[40px] leading-none font-bold whitespace-pre text-glow uppercase">{item}</span>
          <Sparkle size={28} className="shrink-0 text-glow" />
        </Fragment>
      ))}
    </>
  );
}

export function Marquee() {
  const reduce = useReducedMotion();
  const setRef = useRef<HTMLDivElement>(null);
  const setWidth = useRef(0);
  const hovering = useRef(false);
  const speed = useRef(1);
  const x = useMotionValue(0);

  useEffect(() => {
    const el = setRef.current;
    if (!el) return;
    const measure = () => {
      setWidth.current = el.offsetWidth + GAP;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (reduce || !setWidth.current) return;
    const target = hovering.current ? HOVER_FACTOR : 1;
    speed.current += (target - speed.current) * Math.min(1, delta / 120);
    let next = x.get() - (VELOCITY * speed.current * delta) / 1000;
    if (next <= -setWidth.current) next += setWidth.current;
    x.set(next);
  });

  return (
    <div className="flex w-full flex-col items-center overflow-clip bg-glow py-5">
      <div
        className="flex h-[84px] w-[110%] shrink-0 -rotate-2 items-center overflow-x-clip bg-ink"
        onPointerEnter={() => (hovering.current = true)}
        onPointerLeave={() => (hovering.current = false)}
      >
        <motion.div style={{ x }} className="flex items-center gap-10">
          {Array.from({ length: COPIES }, (_, i) => (
            <div
              key={i}
              ref={i === 0 ? setRef : undefined}
              aria-hidden={i > 0}
              className="flex shrink-0 items-center gap-10"
            >
              <ItemSet />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
