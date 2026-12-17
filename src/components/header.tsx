"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "./ui";

const links = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Services", "/services"],
  ["Results", "/case-studies"],
  ["Academy", "/academy"],
  ["Blog", "/blog"],
  ["Contact Us", "/contact"],
];

const services = [
  ["Growthwright™", "/growthwright"],
  ["Voicewright™", "/voicewright"],
  ["Marketing", "/marketing"],
  ["Copywriting", "/copywriting"],
  ["LinkedIn Growth", "/linkedin-growth"],
  ["Branding", "/branding"],
  ["Coaching/Mentorship", "/mentorship"],
];

function Chevron() {
  return (
    <svg
      className="nav-chevron"
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m1.5 3.5 3.5 3.5 3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function ServicesDropdown({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLAnchorElement>(null);
  const dismissed = useRef(false);
  return (
    <div
      className="nav-dropdown"
      data-open={open}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => {
        if (dismissed.current) dismissed.current = false;
        else setOpen(true);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        if (document.activeElement !== trigger.current) {
          dismissed.current = true;
          trigger.current?.focus();
        }
      }}
    >
      <Link
        ref={trigger}
        href="/services"
        aria-current={pathname === "/services" ? "page" : undefined}
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen(false)}
      >
        Services
        <Chevron />
      </Link>
      <ul id="services-menu" className="nav-menu">
        {services.map(([name, href]) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MobileServices({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-line">
      <div className="flex items-center justify-between gap-4">
        <Link
          className="flex-1 py-4"
          href="/services"
          aria-current={pathname === "/services" ? "page" : undefined}
          onClick={onNavigate}
        >
          Services
        </Link>
        <button
          type="button"
          className="-mr-3 grid size-11 place-items-center text-xl"
          aria-expanded={open}
          aria-controls="mobile-services"
          aria-label="Services list"
          onClick={() => setOpen(!open)}
        >
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
      </div>
      {open && (
        <ul id="mobile-services" className="pb-3 pl-4">
          {services.map(([name, href]) => (
            <li key={href}>
              <Link
                className="flex items-center justify-between py-3"
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                onClick={onNavigate}
              >
                {name}
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Wordmark() {
  return (
    <span className="wordmark">
      SLiQWriterS
      <span className="text-yellow" aria-hidden="true">
        .
      </span>
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const offer =
    pathname === "/growthwright"
      ? "Growthwright"
      : pathname === "/voicewright"
        ? "Voicewright"
        : null;
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className={`site-header ${offer ? "offer-header" : ""}`}>
      <div className="container flex min-h-23 items-center justify-between gap-5">
        <Link
          href={offer ? `/${offer.toLowerCase()}` : "/"}
          onClick={() => setOpen(false)}
          aria-label={offer ? `${offer} home` : "SLiQWriterS home"}
        >
          {offer ? (
            <span className="offer-wordmark">
              {offer}
              <sup>™</sup>
              <small>BY SLiQWriterS</small>
            </span>
          ) : (
            <Wordmark />
          )}
        </Link>
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 self-stretch lg:flex"
        >
          {offer ? (
            <>
              <Link href="#system">The system</Link>
              <Link href="#case-studies">The results</Link>
              <Link href="#discovery">Contact Us</Link>
              <Link href="/">
                SLiQWriterS <span aria-hidden="true">↗</span>
              </Link>
            </>
          ) : (
            links.map(([name, href]) =>
              href === "/services" ? (
                <ServicesDropdown key={href} pathname={pathname} />
              ) : (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                >
                  {name}
                </Link>
              ),
            )
          )}
        </nav>
        <Link
          className="header-cta hidden sm:inline-flex"
          href="https://calendly.com/dehchukwuka/30-mins-chat-with-deh"
        >
          {offer === "Growthwright"
            ? "Book Your Free Strategy Call"
            : offer === "Voicewright"
              ? "Book Your Free Discovery Call"
              : "Contact Us"}{" "}
          <Arrow />
        </Link>
        <button
          ref={menuButton}
          type="button"
          className="menu-button lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="container grid max-h-[calc(100dvh-92px)] gap-0 overflow-y-auto border-t border-line pb-6 lg:hidden"
        >
          {links.map(([name, href]) =>
            href === "/services" ? (
              <MobileServices
                key={href}
                pathname={pathname}
                onNavigate={() => setOpen(false)}
              />
            ) : (
              <Link
                className="flex items-center justify-between border-b border-line py-4"
                href={href}
                key={href}
                aria-current={pathname === href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {name}
                <Arrow />
              </Link>
            ),
          )}
        </nav>
      )}
    </header>
  );
}
