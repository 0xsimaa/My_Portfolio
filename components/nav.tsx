"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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

  return (
    <nav
      aria-label="Main"
      // Scrolls horizontally rather than wrapping once the header gets tight
      className="-mx-1 flex max-w-full items-center gap-3 overflow-x-auto px-1 font-mono text-sm [scrollbar-width:none] sm:gap-4 [&::-webkit-scrollbar]:hidden"
    >
      {links.map((link) => {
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
      })}
    </nav>
  );
}
