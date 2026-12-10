"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { mainNav, moreNav, site, type NavLink } from "@/lib/site";
import { ArrowUpRight, ChevronDown, Close, Mail, MapPin, Menu, Phone } from "./icons";
import { cx } from "./ui";

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/") ||
    (href === "/our-services" && pathname.startsWith("/service/"));
}

function MoreLink({ item, onClick, className }: { item: NavLink; onClick?: () => void; className?: string }) {
  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cx(className, item.live && "nav-live")}
        onClick={onClick}
      >
        {item.live ? (
          <span className="nav-live__label">
            <span className="nav-live__dot" aria-hidden="true" />
            <span className="nav-live__text">{item.label}</span>
          </span>
        ) : (
          item.label
        )}
        <ArrowUpRight className={cx("size-3.5 opacity-60", item.live && "nav-live__arrow")} />
      </a>
    );
  }
  return (
    <Link href={item.href} className={className} onClick={onClick}>
      {item.label}
    </Link>
  );
}

function HeaderInner({ pathname }: { pathname: string | null }) {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!moreOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!moreRef.current?.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMoreOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [moreOpen]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    setMoreOpen(false);
  };

  // On the home page the header sits see-through over the hero video until the visitor scrolls.
  const overlay = pathname === "/" && !scrolled;

  return (
    <>
      {/* Utility bar */}
      <div
        className={cx(
          "relative z-50 hidden border-b text-[13px] text-navy-100 md:block",
          overlay ? "border-white/10 bg-transparent" : "border-transparent bg-navy-950",
        )}
      >
        <div className="container-x flex h-10 items-center justify-between gap-6">
          <p className="flex items-center gap-2">
            <MapPin className="size-4 text-brand-500" />
            {site.mailingAddress}
          </p>
          <div className="flex items-center gap-6">
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 transition hover:text-white">
              <Mail className="size-4 text-brand-500" />
              {site.email}
            </a>
            <a href={site.phoneHref} className="flex items-center gap-2 transition hover:text-white">
              <Phone className="size-4 text-brand-500" />
              {site.phone}
            </a>
          </div>
        </div>
      </div>

      <header
        className={cx(
          "sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300",
          overlay ? "bg-transparent" : "bg-white/90 backdrop-blur-xl",
          scrolled ? "border-line shadow-[0_8px_30px_-12px_rgb(0_0_0/0.18)]" : "border-transparent",
        )}
      >
        <div className="container-x flex h-20 items-center justify-between gap-6">
          <Link href="/" className="relative shrink-0" onClick={close} aria-label={`${site.name} home`}>
            {/* logo.png has a solid white background, so the see-through header uses a white-on-transparent copy. */}
            <Image
              src="/images/logo.png"
              alt={site.name}
              width={330}
              height={138}
              priority
              className={cx("h-12 w-auto transition-opacity duration-300 sm:h-14", overlay && "opacity-0")}
            />
            <Image
              src="/images/logo-white.png"
              alt=""
              width={330}
              height={138}
              priority
              aria-hidden="true"
              className={cx(
                "absolute inset-0 h-12 w-auto transition-opacity duration-300 sm:h-14",
                overlay ? "opacity-100" : "opacity-0",
              )}
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "relative whitespace-nowrap rounded-full px-2.5 py-2 text-[14px] font-semibold transition 2xl:px-3.5 2xl:text-[15px]",
                    overlay
                      ? active
                        ? "text-white"
                        : "text-white/85 hover:text-brand-500"
                      : active
                        ? "text-brand-600"
                        : "text-navy-950 hover:text-brand-600",
                  )}
                >
                  {item.label}
                  {active && <span className="absolute inset-x-2.5 -bottom-0.5 2xl:inset-x-3.5 h-0.5 rounded-full bg-brand-600" />}
                </Link>
              );
            })}
            <div className="relative" ref={moreRef}>
              <button
                type="button"
                aria-expanded={moreOpen}
                aria-haspopup="true"
                onClick={() => setMoreOpen((v) => !v)}
                className={cx(
                  "flex items-center gap-1 rounded-full px-2.5 py-2 text-[14px] font-semibold 2xl:px-3.5 2xl:text-[15px] transition",
                  overlay ? "text-white/85 hover:text-brand-500" : "text-navy-950 hover:text-brand-600",
                )}
              >
                More
                <ChevronDown className={cx("size-4 transition-transform", moreOpen && "rotate-180")} />
              </button>
              <div
                className={cx(
                  "absolute right-0 top-full mt-3 w-72 origin-top-right rounded-2xl border border-line bg-white p-2 shadow-lift transition duration-200",
                  moreOpen ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0",
                )}
              >
                {moreNav.map((item) => (
                  <MoreLink
                    key={item.href}
                    item={item}
                    onClick={close}
                    className="flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-navy-950 transition hover:bg-surface hover:text-brand-600"
                  />
                ))}
              </div>
            </div>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/book-a-consultation"
              className={cx(
                "hidden rounded-full px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgb(0_0_0/0.45)] transition sm:inline-flex",
                overlay ? "bg-brand-600 hover:bg-brand-700" : "bg-navy-900 hover:bg-navy-700",
              )}
            >
              Book Consultation
            </Link>
            <button
              type="button"
              className={cx(
                "grid size-11 place-items-center rounded-full border transition xl:hidden",
                overlay ? "border-white/30 text-white" : "border-line text-navy-950",
              )}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <Close /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={cx(
          "fixed inset-0 z-40 bg-navy-950/40 backdrop-blur-sm transition-opacity xl:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={close}
        aria-hidden
      />
      <aside
        className={cx(
          "fixed inset-y-0 right-0 z-50 flex w-[min(88vw,380px)] flex-col overflow-y-auto bg-white shadow-lift transition-transform duration-300 xl:hidden",
          open ? "translate-x-0" : "translate-x-full",
        )}
        aria-label="Mobile menu"
        inert={!open}
      >
        <div className="flex h-20 items-center justify-between border-b border-line px-6">
          <Image src="/images/logo.png" alt="" width={330} height={138} className="h-10 w-auto" />
          <button type="button" onClick={close} aria-label="Close menu" className="grid size-10 place-items-center rounded-full border border-line">
            <Close />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex flex-col p-4">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              className={cx(
                "rounded-xl px-4 py-3 text-base font-semibold",
                isActive(pathname, item.href) ? "bg-brand-50 text-brand-600" : "text-navy-950 hover:bg-surface",
              )}
            >
              {item.label}
            </Link>
          ))}
          <p className="mt-4 px-4 pb-1 text-xs font-bold uppercase tracking-[0.16em] text-muted">More</p>
          {moreNav.map((item) => (
            <MoreLink
              key={item.href}
              item={item}
              onClick={close}
              className="flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium text-navy-950 hover:bg-surface"
            />
          ))}
        </nav>
        <div className="mt-auto space-y-3 border-t border-line p-6">
          <Link
            href="/book-a-consultation"
            onClick={close}
            className="flex w-full justify-center rounded-full bg-navy-900 px-5 py-3.5 font-semibold text-white"
          >
            Book Consultation
          </Link>
          <a href={site.phoneHref} className="flex items-center justify-center gap-2 text-sm font-semibold text-navy-900">
            <Phone className="size-4" /> {site.phone}
          </a>
        </div>
      </aside>
    </>
  );
}

function HeaderWithPath() {
  const pathname = usePathname();
  return <HeaderInner pathname={pathname} />;
}

export function Header() {
  return (
    <Suspense fallback={<HeaderInner pathname={null} />}>
      <HeaderWithPath />
    </Suspense>
  );
}
