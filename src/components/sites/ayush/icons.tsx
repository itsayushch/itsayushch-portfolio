import type { SVGProps } from "react";

// Icon geometry copied from the source's inline SVG symbols (24×24, 1.5 stroke, round caps).
type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Icon({ size = 24, children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Right arrow used inside the pill buttons. */
export function ArrowRight(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.75 12h9.75" />
      <path d="M13.5 5.25 20.25 12 13.5 18.75Z" />
    </Icon>
  );
}

/** Up-right arrow used by menu links, service rows and case-study cards. */
export function ArrowUpRight(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6 18 13.125 10.875" />
      <path d="M8.25 6H18v9.75Z" />
    </Icon>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.75 12h16.5" />
      <path d="M3.75 6h16.5" />
      <path d="M3.75 18h16.5" />
    </Icon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M18.75 5.25 5.25 18.75" />
      <path d="M18.75 18.75 5.25 5.25" />
    </Icon>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 5.25h18V18a.75.75 0 0 1-.75.75H3.75A.75.75 0 0 1 3 18Z" />
      <path d="M21 5.25 12 13.5 3 5.25" />
    </Icon>
  );
}

/** Four-point sparkle used in the marquee and the deck tag. */
export function Sparkle(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7.9 16.099 2.735 14.196a.75.75 0 0 1 0-1.392L7.9 10.9l1.903-5.165a.75.75 0 0 1 1.392 0L13.099 10.9l5.165 1.903a.75.75 0 0 1 0 1.392l-5.165 1.903-1.903 5.165a.75.75 0 0 1-1.392 0Z" />
      <path d="M16.5 1.5v4.5" />
      <path d="M14.25 3.75h4.5" />
      <path d="M21 6.75v3" />
      <path d="M19.5 8.25h3" />
    </Icon>
  );
}

/** Brand mark: the Kanchenjunga ridge seen from Darjeeling, with the sunrise behind it. */
export function BrandMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 32" width={34} height={28} aria-hidden="true" {...props}>
      <circle cx="27" cy="10" r="5" fill="#ffb36b" opacity="0.55" />
      <path
        d="M2 29 L13 9 L18 17 L24 6 L38 29"
        stroke="#ffb36b"
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** GitHub mark (filled). */
export function GithubIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function InstagramIcon(props: IconProps) {
  return (
    <Icon strokeWidth={1.8} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </Icon>
  );
}

function XIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.48l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41Z" />
    </svg>
  );
}

/** The icon for a social network by name, as listed in SOCIALS. */
export function SocialIcon({ name, ...props }: IconProps & { name: "GitHub" | "LinkedIn" | "Instagram" | "X" }) {
  switch (name) {
    case "GitHub":
      return <GithubIcon {...props} />;
    case "LinkedIn":
      return <LinkedinIcon {...props} />;
    case "Instagram":
      return <InstagramIcon {...props} />;
    case "X":
      return <XIcon {...props} />;
  }
}
