/**
 * Single source of truth for identity, contact details and social links.
 * Every page and the metadata in app/layout.tsx read from here, so changing
 * a handle or the deployed URL is a one-line edit.
 */

export const site = {
  name: "Mahaavia Imran",
  handle: "0xsimaa",
  /** Update after the first deploy — feeds metadataBase, sitemap and RSS. */
  url: "https://0xsimaa.vercel.app",
  role: "Cybersecurity Student & Offensive Security Practitioner",
  /** Rendered as the hero wordmark: the dot is accented, the rest is plain. */
  wordmark: { prefix: "0x", dot: ".", suffix: "Simaa" },
  location: "Islamabad, Pakistan",
  email: "mahaaviaimran999@gmail.com",
  phone: "0325-1626856",
  resume: "/resume/mahaavia-imran-resume.pdf",
  description:
    "Cybersecurity student at Air University and offensive security practitioner — red team tooling, penetration testing and CTF challenge development.",
  /** Rotated by the <Typewriter> on the landing page. */
  taglines: [
    "Offensive Security",
    "Red Team Operator",
    "Mobile Pentester",
    "CTF Player",
    "Penetration Tester",
  ],
  /** Single line under the wordmark. */
  tagline: "Behind the veil, I pull the strings.",
  /** Status pill in the hero — the text after the pulsing accent dot. */
  status: "root@0xsimaa — session active",
} as const

export interface SocialLink {
  label: string
  href: string
  /** Single-path SVG icon, rendered at 24x24 in a currentColor <svg>. */
  path: string
}

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/0xsimaa",
    path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/0xsimaa",
    path: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
  },
  {
    label: "Medium",
    href: "https://medium.com/@mahaaviaimran999",
    path: "M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z",
  },
  {
    label: "Email",
    href: "mailto:mahaaviaimran999@gmail.com",
    path: "M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67zM22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z",
  },
]
