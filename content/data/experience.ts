/**
 * Experience, education, certifications and training — the structured half of
 * the About page. Ordered newest first; `current: true` renders a pulsing
 * accent dot on the timeline.
 */

export interface TimelineEntry {
  role: string
  org: string
  orgUrl?: string
  location?: string
  period: string
  current?: boolean
  points: string[]
  tags?: string[]
}

export const experience: TimelineEntry[] = [
  {
    role: "Penetration Testing Intern",
    org: "PkCERT — Pakistan Computer Emergency Response Team",
    orgUrl: "https://pkcert.gov.pk/",
    location: "Islamabad",
    period: "2026",
    points: [
      "Performed authorized penetration testing engagements against real-world production environments.",
      "Conducted independent vulnerability research under PkCERT's Vulnerability Disclosure Program.",
      "Built StealthPi, a portable two-application network assessment platform, as the primary deliverable.",
    ],
    tags: ["Penetration Testing", "Vulnerability Research"],
  },
  {
    role: "Mobile Security Domain Lead",
    org: "Air Hackathon — National Cybersecurity Event",
    location: "Air University, Islamabad",
    period: "2026 — Present",
    current: true,
    points: [
      "Leading the Mobile Security domain at a national-level event spanning multiple sub-events, including a CTF competition.",
    ],
    tags: ["Mobile Security", "Leadership"],
  },
  {
    role: "Blue Team Member",
    org: "AUCSS — Air University Cyber Security Society",
    location: "Islamabad",
    period: "2026 — Present",
    current: true,
    points: [
      "Participating in defensive security operations, threat monitoring and log analysis exercises.",
      "Contributing to CTF challenge development and internal security training sessions.",
    ],
    tags: ["Blue Team", "Log Analysis"],
  },
  {
    role: "CTF & Machine Developer",
    org: "AUCSS — Air University Cyber Security Society",
    location: "Islamabad",
    period: "2025 — Present",
    current: true,
    points: [
      "Designing and deploying CTF challenges and vulnerable machines across web, binary exploitation, forensics and cryptography.",
      "Building realistic multi-stage vulnerability chains rather than isolated single-flag puzzles.",
    ],
    tags: ["Challenge Design", "Web", "Pwn", "Forensics"],
  },
  {
    role: "Official CTF Player",
    org: "AIRXORIUM — Air University Competitive Hacking Team",
    location: "Islamabad",
    period: "2025 — Present",
    current: true,
    points: [
      "Representing Air University in national and international CTF competitions.",
      "Contributing across web, pwn, reverse engineering and OSINT, focusing on high-impact offensive challenges.",
    ],
    tags: ["CTF", "Pwn", "Reverse Engineering", "OSINT"],
  },
  {
    role: "Red Team Member",
    org: "AUCSS — Air University Cyber Security Society",
    location: "Islamabad",
    period: "2025 — 2026",
    points: [
      "Conducted offensive security simulations including vulnerability exploitation and attack chaining.",
      "Gained hands-on exposure to red team methodology, reconnaissance and lateral movement.",
    ],
    tags: ["Red Team", "Lateral Movement"],
  },
]

export interface EducationEntry {
  degree: string
  school: string
  location: string
  period: string
  current?: boolean
}

export const education: EducationEntry[] = [
  {
    degree: "BS Cybersecurity",
    school: "Air University",
    location: "Islamabad, Pakistan",
    period: "2024 — Present",
    current: true,
  },
  {
    degree: "Intermediate in Computer Science (ICS)",
    school: "Jinnah Jam-e High School & College",
    location: "Haripur, Pakistan",
    period: "Completed",
  },
]

export interface Certification {
  name: string
  issuer: string
  year: string
  focus: string
  /** Verification URL, when available */
  url?: string
  /** Drop the badge image in public/static/certs and reference it here */
  image?: string
}

export const certifications: Certification[] = [
  {
    name: "ISO/IEC 27001:2022 Information Security Associate",
    // Issuer taken from the certificate itself (SkillFront, 13 March 2026).
    // The CV credits PECB — worth correcting there.
    issuer: "SkillFront",
    year: "2026",
    focus:
      "Information security management systems, controls and audit terminology.",
    image: "/static/certs/iso.png",
  },
]

export interface TrainingEntry {
  platform: string
  url?: string
  detail: string
  highlights: string[]
}

export const training: TrainingEntry[] = [
  {
    platform: "TryHackMe — Premium",
    url: "https://tryhackme.com/",
    detail:
      "Completed the Pre-Security, Cybersecurity 101 and Jr. Penetration Tester learning paths.",
    highlights: ["Web exploitation", "Privilege escalation", "Network attacks"],
  },
  {
    platform: "Hack The Box",
    url: "https://www.hackthebox.com/",
    detail:
      "Solving vulnerable machines with a focus on exploitation, privilege escalation and post-exploitation.",
    highlights: ["Active Directory", "Post-exploitation"],
  },
  {
    platform: "PortSwigger Web Security Academy",
    url: "https://portswigger.net/web-security",
    detail:
      "Worked through labs covering XSS, SQL injection, authentication bypass and path traversal.",
    highlights: ["XSS", "SQLi", "Auth bypass", "Path traversal"],
  },
  {
    platform: "Metasploitable 2",
    detail:
      "Built and exploited a deliberately vulnerable lab to practise enumeration, exploitation and privilege escalation end to end.",
    highlights: ["Enumeration", "Exploitation"],
  },
]
