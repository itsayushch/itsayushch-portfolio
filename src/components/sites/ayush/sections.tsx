"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CASE_STUDIES, EXPERIENCE, GITHUB, POSTS, SERVICES, STATS } from "./data";
import { ArrowUpRight, GithubIcon } from "./icons";
import { Reveal, ScrollTransform } from "./motion";
import { PillButton } from "./pill-button";


function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("t-label text-glow-dim", className)}>{children}</p>;
}

/** Title block + optional pill button, as used by "Case studies" and "Latest notes". */
function SectionHeader({
  eyebrow,
  title,
  button,
}: {
  eyebrow: string;
  title: string;
  button?: { href: string; label: string };
}) {
  return (
    <Reveal className="flex w-full flex-col items-start gap-5 tab:flex-row tab:flex-wrap tab:items-end tab:justify-between tab:gap-0">
      <div className="flex flex-col gap-4">
        <Eyebrow className="whitespace-pre">{eyebrow}</Eyebrow>
        <h2 className="t-h2 whitespace-pre text-glow">{title}</h2>
      </div>
      {button && <PillButton href={button.href} label={button.label} />}
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */

export function Statement() {
  return (
    <section id="about" className="flex w-full scroll-mt-20 flex-col items-center overflow-clip px-5 py-[120px] tab:px-10 tab:py-[140px]">
      <div className="flex w-full max-w-[1120px] flex-col gap-14">
        <Reveal y={20}>
          <Eyebrow>(01) About</Eyebrow>
        </Reveal>
        <ScrollTransform from={{ opacity: 0.25, y: 60 }} to={{ opacity: 1, y: 0 }}>
          <h2 className="t-h2 text-balance text-glow">
            I build fast, reliable products end to end, from the database to the AI.
          </h2>
        </ScrollTransform>
        <div className="grid w-full grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-6 tab:flex tab:items-center">
          {STATS.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.1}
              className="flex w-full flex-col gap-2 pt-6 shadow-[inset_0_1px_0_#ffb36b29] tab:flex-1"
            >
              <h3 className="t-h2 text-glow">{stat.num}</h3>
              <p className="t-label text-glow-dim">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function FeaturedWork() {
  return (
    <section id="work" className="flex w-full scroll-mt-20 flex-col items-center px-5 pb-16 tab:px-10 tab:pb-[88px] desk:pb-[120px]">
      <div className="flex w-full max-w-[1120px] flex-col gap-10">
        <SectionHeader
          eyebrow="(02) Featured work"
          title="Selected work"
          button={{ href: GITHUB, label: "ALL PROJECTS" }}
        />
        <div className="flex w-full flex-col gap-8">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.title}
              className="group sticky top-[90px] flex w-full flex-col gap-6 rounded-[10px] bg-ink-2 ring-1 ring-[#ffb36b24] ring-inset p-4 shadow-[0_-12px_40px_#00000040] tab:p-6 desk:top-[120px] desk:h-[600px] desk:flex-row desk:items-center desk:gap-10"
            >
              <div className="relative h-[260px] w-full shrink-0 overflow-clip rounded-md tab:h-[360px] desk:h-full desk:w-auto desk:flex-1">
                <motion.div
                  className="absolute inset-0"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", bounce: 0, duration: 0.7 }}
                >
                  <Image
                    src={study.image}
                    alt={`${study.title} cover illustration`}
                    fill
                    sizes="(min-width: 1200px) 612px, (min-width: 810px) calc(100vw - 128px), calc(100vw - 72px)"
                    className="object-cover"
                    quality={85}
                  />
                </motion.div>
              </div>
              <div className="flex w-full flex-col justify-start gap-7 desk:h-full desk:w-[420px] desk:shrink-0 desk:justify-center desk:gap-10 desk:py-4 desk:pr-2">
                <div className="flex w-full flex-col items-start gap-[18px]">
                  <span className="t-label rounded-full bg-glow px-3 py-1.5 text-ink">{study.year}</span>
                  <h3 className="text-[44px] leading-[0.9] font-extrabold uppercase [overflow-wrap:anywhere] text-glow tab:text-[64px] desk:text-[60px]">{study.title}</h3>
                  <p className="t-label text-glow-dim">{study.category}</p>
                  <p className="t-body text-glow-dim">{study.summary}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {/* The live-site link stretches over the whole card; the GitHub button sits above it. */}
                  <a
                    href={study.href}
                    target="_blank"
                    rel="noopener"
                    className="group/live flex items-center gap-3 rounded-full bg-glow py-1.5 pr-6 pl-1.5 text-ink transition-colors duration-300 after:absolute after:inset-0 after:rounded-[10px] after:content-[''] hover:bg-[#ffcf9e]"
                  >
                    <span className="flex size-10 items-center justify-center rounded-full bg-ink text-glow transition-transform duration-300 group-hover/live:rotate-45">
                      <ArrowUpRight size={20} />
                    </span>
                    <span className="t-ui whitespace-pre">View live site</span>
                  </a>
                  <a
                    href={study.repo}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${study.title} source on GitHub`}
                    className="relative z-10 flex h-[52px] items-center gap-2.5 rounded-full border border-[rgba(255,179,107,0.45)] px-5 text-glow transition-colors duration-300 hover:border-glow hover:bg-glow hover:text-ink"
                  >
                    <GithubIcon size={20} />
                    <span className="t-ui">GitHub</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function Services() {
  return (
    <section id="skills" className="flex w-full scroll-mt-20 flex-col items-center overflow-clip bg-glow px-5 py-16 tab:px-10 tab:py-[88px] desk:py-[120px]">
      <div className="flex w-full max-w-[1120px] flex-col gap-12">
        <Reveal className="flex w-full flex-col gap-4">
          <p className="t-label text-ink-dim">(03) Skills</p>
          <h2 className="t-h2 text-ink">What I build</h2>
        </Reveal>
        <div className="flex w-full flex-col shadow-[inset_0_1px_0_#11173538]">
          {SERVICES.map((service, i) => (
            <Reveal key={service} y={30} delay={i * 0.08}>
              <motion.a
                href={GITHUB}
                target="_blank"
                rel="noopener"
                whileHover={{ x: 16 }}
                transition={{ type: "spring", bounce: 0.25, duration: 0.45 }}
                className="flex w-full items-center gap-6 px-2 py-7 shadow-[inset_0_-1px_0_#11173538]"
              >
                <span className="t-label whitespace-pre text-ink-dim">{String(i + 1).padStart(2, "0")}</span>
                <ScrollTransform
                  className="min-w-0 flex-1"
                  from={{ opacity: 0.4, x: i % 2 === 0 ? 60 : -60 }}
                  to={{ opacity: 1, x: 0 }}
                >
                  <h3 className="text-[40px] leading-none font-extrabold text-ink uppercase tab:text-[64px] desk:text-[92px]">
                    {service}
                  </h3>
                </ScrollTransform>
                <motion.span
                  className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#11173580] text-ink tab:size-[60px]"
                  whileHover={{ backgroundColor: "rgb(17, 23, 53)", color: "rgb(255, 179, 107)", rotate: 45 }}
                  transition={{ type: "spring", bounce: 0.3, duration: 0.4 }}
                >
                  <ArrowUpRight size={24} />
                </motion.span>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function Experience() {
  return (
    <section id="experience" className="flex w-full scroll-mt-20 flex-col items-center overflow-clip px-5 py-16 tab:px-10 tab:py-[88px] desk:py-[120px]">
      <div className="flex w-full max-w-[1120px] flex-col gap-12">
        <Reveal className="flex w-full flex-col gap-4">
          <Eyebrow>(04) Experience</Eyebrow>
          <h2 className="t-h2 text-glow">Where I’ve built</h2>
        </Reveal>
        <div className="flex w-full flex-col gap-3 tab:grid tab:auto-rows-[minmax(0,1fr)] tab:grid-cols-[repeat(auto-fill,minmax(300px,1fr))] tab:gap-4 desk:grid-cols-[repeat(auto-fill,minmax(320px,1fr))]">
          {EXPERIENCE.map((job, i) => (
            <Reveal key={job.org} y={60} delay={i * 0.12} className="h-full">
              <motion.a
                href={job.href}
                target="_blank"
                rel="noopener"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
                className="flex h-full min-h-[340px] w-full flex-col justify-between rounded-md bg-ink-2 p-8"
              >
                <div className="flex flex-col gap-5">
                  <span className="t-label w-fit rounded-full bg-glow px-3 py-1.5 text-ink">{job.period}</span>
                  <h3 className="t-h3 text-glow">{job.org}</h3>
                  <p className="t-quote text-glow-dim">{job.summary}</p>
                </div>
                <div className="flex w-full items-center gap-3.5 pt-6 shadow-[inset_0_1px_0_#ffb36b29]">
                  <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <span className="t-ui text-glow">{job.role}</span>
                    {job.place && <span className="t-label text-glow-dim">{job.place}</span>}
                  </span>
                  <ArrowUpRight size={22} className="shrink-0 text-glow" />
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function Journal() {
  return (
    <section id="builds" className="flex w-full scroll-mt-20 flex-col items-center overflow-clip px-5 pb-16 tab:px-10 tab:pb-[88px] desk:pb-[120px]">
      <div className="flex w-full max-w-[1120px] flex-col gap-10">
        <SectionHeader
          eyebrow="(05) More builds"
          title="Side projects"
          button={{ href: GITHUB, label: "VIEW GITHUB" }}
        />
        <div className="flex w-full flex-col gap-10 tab:grid tab:grid-cols-[repeat(auto-fill,minmax(300px,1fr))] tab:gap-x-6 desk:grid-cols-[repeat(auto-fill,minmax(320px,1fr))]">
          {POSTS.map((post, i) => (
            <Reveal key={post.title} y={60} delay={i * 0.12}>
              <article className="group relative flex w-full flex-col gap-4">
                <div className="relative h-[280px] w-full overflow-clip rounded-md bg-ink-2">
                  <motion.div
                    className="absolute inset-0"
                    whileHover={{ scale: 1.07 }}
                    transition={{ type: "spring", bounce: 0, duration: 0.7 }}
                  >
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(min-width: 1200px) 357px, (min-width: 810px) 50vw, calc(100vw - 40px)"
                      className="object-cover"
                    quality={85}
                    />
                  </motion.div>
                </div>
                <p className="t-label text-glow-dim">{post.category}</p>
                <h3 className="t-h3 text-glow">
                  {/* Stretched over the card, so the image and title open the live site */}
                  <a
                    href={post.href}
                    target="_blank"
                    rel="noopener"
                    className="after:absolute after:inset-0 after:content-['']"
                  >
                    {post.title}
                  </a>
                </h3>
                <div className="relative z-10 flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={post.href}
                    target="_blank"
                    rel="noopener"
                    className="t-ui flex h-10 items-center gap-2 rounded-full bg-glow pr-4 pl-3 text-[15px] text-ink transition-colors duration-300 hover:bg-[#ffcf9e]"
                  >
                    <ArrowUpRight size={18} />
                    Live site
                  </a>
                  <a
                    href={post.repo}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${post.title.split(":")[0]} source on GitHub`}
                    className="t-ui flex h-10 items-center gap-2 rounded-full border border-[rgba(255,179,107,0.45)] px-4 text-[15px] text-glow transition-colors duration-300 hover:border-glow hover:bg-glow hover:text-ink"
                  >
                    <GithubIcon size={18} />
                    GitHub
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
