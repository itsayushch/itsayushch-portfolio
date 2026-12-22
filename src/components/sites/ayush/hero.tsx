"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { CONTACT_HREF, GITHUB, SOCIALS } from "./data";
import { SocialIcon, Sparkle } from "./icons";
import { LiquidBackground } from "./liquid-background";
import { EASE_OUT, loopTransition, usePageScrollTransform } from "./motion";
import { PillButton } from "./pill-button";

const appear = (delay: number) => ({ duration: 1, ease: EASE_OUT, delay });

/**
 * Photo deck cards, in source DOM (stacking) order.
 * Positions are the source's desktop/tablet (600×380 deck) and phone (350×260 deck) values.
 */
const DECK = [
  { src: "/sites/ayush/hero/six-k-hills.webp", rotate: -16, from: { x: 210, y: 240 }, delay: 0.55, loopY: 10, loop: [2.6, 0], pos: "top-[87px] left-px tab:top-[96px] tab:left-[37px]" },
  { src: "/sites/ayush/hero/report-card.webp", rotate: 16, from: { x: -210, y: 240 }, delay: 0.6, loopY: 10, loop: [3.8, 0.8], pos: "top-[87px] left-[233px] tab:top-[96px] tab:left-[373px]" },
  { src: "/sites/ayush/hero/jeevan-mitra.webp", rotate: -8, from: { x: 105, y: 240 }, delay: 0.65, loopY: -10, loop: [2.9, 0.2], pos: "top-[51px] left-[59px] tab:top-[44px] tab:left-[121px]" },
  { src: "/sites/ayush/hero/kanaka-sweets.webp", rotate: 8, from: { x: -105, y: 240 }, delay: 0.7, loopY: -10, loop: [3.5, 0.6], pos: "top-[51px] left-[175px] tab:top-[44px] tab:left-[289px]" },
  { src: "/sites/ayush/avatar.webp", rotate: 0, from: { x: 0, y: 240 }, delay: 0.75, loopY: 10, loop: [3.2, 0.4], pos: "top-[34px] left-[117px] tab:top-[20px] tab:left-[205px]" },
] as const;

function Wordmark() {
  const reduce = useReducedMotion();
  const style = usePageScrollTransform({ opacity: 1, scale: 1, y: 0 }, { opacity: 0.25, scale: 0.94, y: 120 }, 140);
  return (
    <motion.h1
      style={style}
      aria-label="Ayush Chowdhury, full-stack developer"
      className="w-full text-center leading-none font-extrabold tracking-[-0.04em] whitespace-pre text-glow uppercase text-[calc((100vw-40px)*0.47)] tab:text-[310px] desk:text-[470px]"
    >
      {"Ayush".split("").map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block"
          initial={reduce ? false : { opacity: 0, y: 140, rotate: 6, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, rotate: 0, filter: "blur(0px)" }}
          transition={{ type: "spring", bounce: 0.2, duration: 1, delay: 0.1 + i * 0.05 }}
        >
          {ch}
        </motion.span>
      ))}
    </motion.h1>
  );
}

function PhotoDeck() {
  const reduce = useReducedMotion();
  const style = usePageScrollTransform({ scale: 1, y: 0 }, { scale: 1.04, y: -40 }, 140);
  return (
    <motion.div style={style} className="relative order-0 h-[260px] w-[350px] shrink-0 tab:h-[380px] tab:w-[600px]">
      {DECK.map((card, i) => (
        <motion.div
          key={card.src}
          className={`absolute h-[160px] w-[116px] tab:h-[260px] tab:w-[190px] ${card.pos}`}
          animate={reduce ? undefined : { y: card.loopY }}
          transition={loopTransition(card.loop[0], card.loop[1])}
        >
          <motion.a
            href={card.src.includes("avatar") ? GITHUB : "#work"}
            aria-label={card.src.includes("avatar") ? "Ayush on GitHub" : `Selected work ${i + 1}`}
            className="relative block size-full overflow-clip rounded-[10px] border-[3px] border-glow shadow-[0_24px_48px_#03050f73,0_6px_12px_#03050f4d] tab:border-4"
            initial={reduce ? false : { opacity: 0, x: card.from.x, y: card.from.y, scale: 0.7, rotate: 0 }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: card.rotate }}
            transition={{ type: "spring", bounce: 0.3, duration: 1.2, delay: card.delay }}
            whileHover={{ scale: 1.08, y: -36, rotate: 0, transition: { type: "spring", bounce: 0.35, duration: 0.5 } }}
          >
            <Image src={card.src} alt="" fill sizes="(min-width: 810px) 190px, 116px" className="object-cover" quality={85} priority />
          </motion.a>
        </motion.div>
      ))}

      {/* "Selected work" tag */}
      <motion.div
        className="absolute top-0 left-[112px] z-[2] tab:-top-3.5 tab:left-[236px]"
        initial={reduce ? false : { opacity: 0, y: -20, scale: 0.6, rotate: 0 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: -4 }}
        transition={appear(1.3)}
      >
        <motion.div
          className="flex items-center gap-2 rounded-full bg-glow px-3.5 py-2 text-ink"
          animate={reduce ? undefined : { rotate: 8 }}
          transition={loopTransition(1.8)}
        >
          <Sparkle size={14} />
          <span className="t-label whitespace-nowrap">Selected work</span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (y: number) => (reduce ? false : { opacity: 0.001, y });

  return (
    <section className="relative flex w-full flex-col items-center overflow-clip bg-ink px-5 pt-5 pb-12 tab:px-8 tab:pt-6 tab:pb-14 desk:px-10 desk:pt-7">
      <LiquidBackground className="absolute inset-0 opacity-55" />

      <div className="relative z-[1] flex w-full max-w-[1200px] flex-col items-center gap-2">
        {/* Meta row */}
        <motion.div
          initial={fade(-20)}
          animate={{ opacity: 1, y: 0 }}
          transition={appear(0)}
          className="flex w-full flex-wrap items-center justify-between pb-2 tab:flex-nowrap"
        >
          <p className="t-label text-glow-dim">(Portfolio) ©2026</p>
          <p className="t-label hidden text-glow-dim tab:block">Full-stack · AI · Mobile</p>
          <div className="flex items-center gap-2 rounded-full px-3.5 ring-1 ring-[#ffb36b59] ring-inset py-[7px]">
            <motion.span
              className="size-2 rounded-full bg-glow"
              animate={reduce ? undefined : { opacity: 0.2, scale: 1.6 }}
              transition={loopTransition(0.9)}
            />
            <span className="t-label text-glow">Open to work</span>
          </div>
        </motion.div>

        <Wordmark />

        {/* Hero row */}
        <div className="flex w-full flex-col items-center gap-9 desk:flex-row desk:items-end desk:justify-between desk:gap-0">
          <motion.div
            initial={fade(40)}
            animate={{ opacity: 1, y: 0 }}
            transition={appear(0.9)}
            className="order-1 flex w-full flex-col items-center gap-[18px] desk:order-none desk:w-[230px] desk:items-start desk:pb-6"
          >
            <h3 className="t-h3 w-full text-center text-glow desk:text-left">Hi, I’m Ayush</h3>
            <p className="t-body w-full text-center text-glow-dim desk:text-left">
              A full-stack developer from Darjeeling and an IIT Madras data science student, shipping web, mobile and AI products.
            </p>
            <div className="flex items-center gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={s.name}
                  title={s.name}
                  className="flex size-10 items-center justify-center rounded-full border border-[rgba(255,179,107,0.35)] text-glow transition-colors duration-300 hover:border-glow hover:bg-glow hover:text-ink"
                >
                  <SocialIcon name={s.name} size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          <PhotoDeck />

          <motion.div
            initial={fade(40)}
            animate={{ opacity: 1, y: 0 }}
            transition={appear(1)}
            className="order-2 flex w-full flex-col items-center gap-[18px] desk:order-none desk:w-[230px] desk:items-end desk:pb-6"
          >
            <p className="t-body w-full text-center text-glow-dim desk:text-right">
              Next.js, TypeScript and serverless AI, from database schema to deployed product.
            </p>
            <PillButton href={CONTACT_HREF} label="LET’S TALK" />
            <div className="flex items-center gap-2.5">
              <span className="text-[32px] leading-none font-bold text-glow">75+</span>
              <span className="t-label text-glow-dim">Public repos</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
