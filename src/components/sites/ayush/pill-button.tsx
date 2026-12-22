import { cn } from "@/lib/utils";
import { ArrowRight } from "./icons";

type PillButtonProps = {
  href: string;
  label: string;
  className?: string;
};

/**
 * Glow pill with the arrow circle inside it, on the left.
 * Hover: the pill lightens and the arrow turns −45°.
 */
export function PillButton({ href, label, className }: PillButtonProps) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className={cn(
        "group inline-flex h-12 shrink-0 items-center gap-3 rounded-full bg-glow pr-6 pl-1.5 text-ink transition-colors duration-300 ease-framer hover:bg-[#ffcf9e]",
        className,
      )}
    >
      <span className="flex size-9 items-center justify-center rounded-full bg-ink text-glow">
        <ArrowRight
          size={18}
          className="transition-transform duration-300 ease-framer group-hover:-rotate-45"
        />
      </span>
      <span className="t-ui whitespace-nowrap">{label}</span>
    </a>
  );
}
