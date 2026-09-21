"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/data/site";

/**
 * Header brand: the `0xsimaa` wordmark with a small circular portrait to its
 * left. The portrait is hidden on the landing page, which already shows the
 * large glitch portrait.
 */
export function Brand() {
  const pathname = usePathname();
  const onHome = pathname === "/";

  return (
    <Link
      href="/"
      className="flex shrink-0 items-center gap-2 font-mono text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-accent"
    >
      {!onHome && (
        <span className="relative inline-block h-7 w-7 shrink-0 overflow-hidden rounded-full ring-1 ring-accent/60 ring-offset-2 ring-offset-background">
          <Image
            src="/static/images/ayanokoji.jpg"
            alt=""
            fill
            sizes="28px"
            className="object-cover"
          />
        </span>
      )}
      <span>
        {site.wordmark.prefix}
        <span className="text-accent">{site.wordmark.dot}</span>
        {site.wordmark.suffix}
      </span>
      <span className="sr-only">{site.name} — home</span>
    </Link>
  );
}
