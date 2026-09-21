import Link from "next/link";
import { site, socials } from "@/content/data/site";

/**
 * Terminal-flavored footer: an echo'd copyright, the social row and a
 * status LED.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="not-prose mt-16 border-t border-border pb-4 pt-6 font-mono text-xs text-muted-foreground">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <p>
          <span className="text-accent">$</span> echo &quot;© {year}{" "}
          {site.handle}&quot;
        </p>

        <div className="flex items-center gap-4">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              className="transition-colors hover:text-accent"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d={social.path} />
              </svg>
            </a>
          ))}
          <Link href="/rss.xml" className="transition-colors hover:text-accent">
            rss
          </Link>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_6px_rgb(var(--accent)/0.8)]" />
            all systems operational
          </span>
        </div>
      </div>
    </footer>
  );
}
