import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "./icons";

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em]",
        tone === "light" ? "text-brand-600" : "text-brand-100",
      )}
    >
      <span className={cx("h-px w-6", tone === "light" ? "bg-brand-600" : "bg-brand-100")} />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  tone = "light",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left";
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cx(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2
        className={cx(
          "mt-4 text-3xl font-extrabold leading-[1.12] sm:text-[2.6rem]",
          tone === "dark" && "!text-white",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className={cx("mt-5 text-justify hyphens-auto text-lg leading-relaxed", align === "center" && "[text-align-last:center]", tone === "dark" ? "text-navy-100" : "text-muted")}>
          {intro}
        </p>
      )}
    </div>
  );
}

type ButtonVariant = "primary" | "navy" | "outline" | "ghost-light" | "white";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-navy-900 text-white shadow-[0_10px_24px_-10px_rgb(0_0_0/0.45)] hover:bg-navy-700",
  navy: "bg-navy-900 text-white shadow-[0_10px_24px_-10px_rgb(0_0_0/0.7)] hover:bg-navy-800",
  outline: "border border-navy-200 bg-white text-navy-900 hover:border-navy-900",
  "ghost-light": "border border-white/30 text-white hover:bg-white/10",
  white: "bg-white text-navy-900 hover:bg-navy-50",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = true,
  className,
  ...rest
}: ComponentProps<typeof Link> & { variant?: ButtonVariant; arrow?: boolean }) {
  return (
    <Link
      href={href}
      className={cx(
        "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition duration-200",
        variants[variant],
        className,
      )}
      {...rest}
    >
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />}
    </Link>
  );
}

export function IconBadge({ children, tone = "brand" }: { children: ReactNode; tone?: "brand" | "navy" | "glass" }) {
  return (
    <span
      className={cx(
        "inline-grid size-12 shrink-0 place-items-center rounded-2xl [&>svg]:size-6",
        tone === "brand" && "bg-brand-50 text-brand-600",
        tone === "navy" && "bg-navy-50 text-navy-900",
        tone === "glass" && "bg-white/10 text-white ring-1 ring-white/15",
      )}
    >
      {children}
    </span>
  );
}
