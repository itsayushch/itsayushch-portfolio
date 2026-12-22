"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { CONTACT_HREF, EMAIL, FOOTER_COLUMNS, LOCATION, SOCIALS, WEBLYX } from "./data";
import { ArrowUpRight, SocialIcon } from "./icons";
import { Reveal, ScrollTransform, loopTransition } from "./motion";
import { PillButton } from "./pill-button";

/** Ayush's local time in Darjeeling (IST), ticking each minute. Empty until mounted, to avoid a hydration mismatch. */
function useLocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    });
    const tick = () => setTime(fmt.format(new Date()).toUpperCase());
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(EMAIL);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = CONTACT_HREF;
        }
      }}
      className="t-ui flex h-12 cursor-pointer items-center gap-2 rounded-full border border-[rgba(255,179,107,0.45)] px-5 text-glow transition-colors duration-300 hover:border-glow hover:bg-[rgba(255,179,107,0.08)]"
    >
      {copied ? "Copied!" : "Copy email"}
    </button>
  );
}

export function Footer() {
  const time = useLocalTime();

  return (
    <footer id="contact" className="flex w-full scroll-mt-20 flex-col items-center bg-glow p-3 tab:p-6">
      <div className="relative flex w-full max-w-[1240px] flex-col overflow-clip rounded-md bg-ink">
        {/* Sunrise glow behind the headline */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(226,122,63,0.35),rgba(255,179,107,0.08)_60%,transparent)] blur-2xl"
        />

        {/* Call to action */}
        <div className="relative flex flex-col gap-10 px-6 pt-16 tab:px-10 tab:pt-20 desk:px-14 desk:pt-24">
          <Reveal y={40} className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="t-label text-glow-dim">(06) Contact</span>
              <span className="flex items-center gap-2 rounded-full bg-[rgba(255,179,107,0.1)] px-3 py-1.5">
                <motion.span
                  className="size-2 rounded-full bg-glow"
                  animate={{ opacity: 0.2, scale: 1.6 }}
                  transition={loopTransition(0.9)}
                />
                <span className="t-label text-glow">Open to internships & freelance</span>
              </span>
            </div>
            <ScrollTransform from={{ opacity: 0.35, y: 50 }} to={{ opacity: 1, y: 0 }}>
              <h2 className="max-w-[900px] text-[56px] leading-[0.88] font-extrabold tracking-[-0.01em] text-balance uppercase text-glow tab:text-[88px] desk:text-[120px]">
                Let’s build something <span className="text-[#e27a3f]">together</span>
              </h2>
            </ScrollTransform>
            <a
              href={CONTACT_HREF}
              className="group flex w-fit max-w-full items-center gap-3 text-[22px] leading-tight font-semibold text-glow tab:text-[32px] desk:text-[40px]"
            >
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 [overflow-wrap:anywhere] transition-[background-size] duration-500 ease-framer group-hover:bg-[length:100%_2px]">
                {EMAIL}
              </span>
              <ArrowUpRight
                size={32}
                className="shrink-0 transition-transform duration-300 group-hover:rotate-45"
              />
            </a>
          </Reveal>

          <div className="flex flex-wrap items-center gap-3">
            <PillButton href={CONTACT_HREF} label="EMAIL ME" />
            <CopyEmail />
            <div className="flex items-center gap-2.5 tab:ml-auto">
              {SOCIALS.map((s) => (
                <motion.a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={s.name}
                  title={s.name}
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="flex size-12 items-center justify-center rounded-full border border-[rgba(255,179,107,0.35)] text-glow transition-colors duration-300 hover:border-glow hover:bg-glow hover:text-ink"
                >
                  <SocialIcon name={s.name} size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Info + link columns */}
        <div className="relative mx-6 mt-16 grid grid-cols-2 gap-x-6 gap-y-10 pt-10 shadow-[inset_0_1px_0_rgba(255,179,107,0.16)] tab:mx-10 tab:grid-cols-4 desk:mx-14 desk:mt-20">
          <div className="col-span-2 flex flex-col gap-3.5 tab:col-span-1">
            <p className="t-label text-glow-dim">Based in</p>
            <p className="t-ui text-glow">{LOCATION}</p>
            <p className="t-label text-glow-dim">
              Local time <span className="text-glow tabular-nums">{time || "--:--"}</span> IST
            </p>
          </div>
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <p className="t-label text-glow-dim">{col.title}</p>
              {col.links.map((link) =>
                link.href.startsWith("http") ? (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener"
                    className="t-ui t-link group flex w-fit items-center gap-1"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={16}
                      className="opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    />
                  </a>
                ) : (
                  <Link key={link.label} href={link.href} className="t-ui t-link w-fit">
                    {link.label}
                  </Link>
                ),
              )}
            </div>
          ))}
        </div>

        {/* Giant wordmark, fading into the card */}
        <div aria-hidden className="relative mt-12 select-none overflow-hidden px-4 desk:mt-16">
          <p className="bg-[linear-gradient(180deg,#ffb36b_0%,rgba(255,179,107,0.35)_55%,rgba(255,179,107,0)_100%)] bg-clip-text text-center text-[24vw] leading-[0.78] font-extrabold tracking-[-0.03em] text-transparent uppercase desk:text-[290px]">
            Ayush
          </p>
        </div>

        {/* Bottom bar */}
        <div className="relative flex flex-col gap-3 px-6 py-5 shadow-[inset_0_1px_0_rgba(255,179,107,0.16)] tab:flex-row tab:items-center tab:justify-between tab:px-10 desk:px-14">
          <p className="t-label text-glow-dim">© 2026 Ayush Chowdhury · Built with Next.js</p>
          <div className="t-label flex items-center gap-4 text-glow-dim">
            <a href={WEBLYX} target="_blank" rel="noopener" className="t-link">
              Weblyx Studio
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="t-link flex cursor-pointer items-center gap-1.5 uppercase"
            >
              Back to top
              <ArrowUpRight size={14} className="-rotate-45" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
