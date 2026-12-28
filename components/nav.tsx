"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Header routes. Add an entry here and the underline/active state follows. */
const links = [
  { href: "/", label: "Profile" },
  { href: "/about", label: "About" },
  { href: "/certifications", label: "Certifications" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu after navigating, and on Escape
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const renderLinks = () =>
    links.map((link) => {
        const isActive =
          link.href === "/"
            ? pathname === "/"
            : pathname.startsWith(link.href) ||
              // /blog owns the post routes
              (link.href === "/blog" && pathname.startsWith("/posts"));

        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            aria-current={isActive ? "page" : undefined}
            className={`relative shrink-0 py-1 transition-colors hover:text-accent after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-accent after:transition-transform after:duration-300 ${
              isActive
                ? "text-accent after:scale-x-100"
                : "text-muted-foreground after:scale-x-0 hover:after:scale-x-100"
            }`}
          >
            {link.label}
          </Link>
        );
    });

  return (
    <>
      <nav
        aria-label="Main"
        className="hidden items-center gap-4 font-mono text-sm md:flex"
      >
        {renderLinks()}
      </nav>

      {/* Below md the links do not fit, so they move into a dropdown */}
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="order-last flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-accent hover:text-accent md:hidden"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
        </svg>
      </button>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full mt-2 flex flex-col items-start gap-2 rounded-xl border border-border/80 bg-background px-4 py-3 font-mono text-sm shadow-lg md:hidden"
        >
          {renderLinks()}
        </nav>
      )}
    </>
  );
}
