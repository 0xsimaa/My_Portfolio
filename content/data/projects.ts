/**
 * Portfolio projects.
 *
 * To add one, append an object to `projects` — the grid, the featured strip on
 * the landing page and the /projects filters all derive from this array.
 *
 * `repo: null` marks work that has no public repository yet; the card then
 * renders a "private" badge instead of a dead GitHub link.
 *
 * Descriptions for the public projects are cross-checked against the repo
 * README on github.com/0xsimaa so the stacks listed here stay accurate.
 */

export interface Project {
  /** Stable key, also used as the anchor id */
  slug: string
  name: string
  tagline: string
  description: string
  stack: string[]
  /** Public repository URL, or null when the source is not public */
  repo: string | null
  /** Live demo / write-up, when one exists */
  link?: string
  year: string
  category: "Red Team" | "Blue Team" | "Tooling" | "Research" | "Infrastructure"
  /** Surfaced on the landing page */
  featured?: boolean
  /** Drop a file in public/static/projects and reference it here */
  image?: string
}

export const projects: Project[] = [
  {
    slug: "stealthpi",
    name: "StealthPi",
    tagline: "Portable network assessment platform",
    description:
      "A Raspberry Pi 5-based portable assessment appliance, built as the primary deliverable of the PkCERT internship. Two fully decoupled Flask applications talk over a token-authenticated REST API: a Scanner App doing Scapy host discovery, port scanning, deep packet inspection and PCAP capture with 500 MB rotation and SHA-256 finalisation, and an operator Dashboard that syncs and verifies those captures, raises alerts, summarises PCAPs and generates print-ready reports through a local Ollama model. The Scanner has zero dependency on the Dashboard being online.",
    stack: ["Python", "Flask", "Scapy", "SQLite", "pyshark", "Ollama", "Raspberry Pi 5"],
    repo: "https://github.com/0xsimaa/Stealth_Pi",
    year: "2026",
    category: "Tooling",
    featured: true,
  },
  {
    slug: "windows-compliance-tool",
    name: "Windows Compliance Tool v2.0",
    tagline: "CIS / NIST / ISO 27001 posture auditing",
    description:
      "A desktop auditing application that scores a Windows host against parameters drawn from NIST SP 800-53, ISO/IEC 27001:2022 and the CIS Controls. Nine check modules cover firewall state, antivirus, password policy, patching, local and admin accounts, BitLocker, event logging, installed software and exposed network shares, rolled up into a 0-100 compliance score with text and JSON report export.",
    stack: ["C++17", "Windows SDK", "Visual Studio 2022", "HTML"],
    repo: "https://github.com/0xsimaa/Windows_Compliance_Tool_V_2.0",
    year: "2026",
    category: "Blue Team",
    featured: true,
  },
  {
    slug: "smart-route",
    name: "Smart Route",
    tagline: "Android mock-location research framework",
    description:
      "A native Android application that injects real mock GPS coordinates through the operating system's test location provider, so any app reading device location sees the injected position as though it came from the GPS hardware. Supports road-following routes via the Directions and Places APIs, configurable speed and acceleration profiles, multi-waypoint journeys, a foreground service with live telemetry, leak detection between real and injected GPS, an encrypted audit log and GPX 1.1 export. Built for privacy research, geofencing analysis and location-dependent app testing on authorised devices.",
    stack: ["Java", "Android SDK", "Material 3", "Google Maps SDK", "Directions API"],
    repo: "https://github.com/0xsimaa/Smart_Route",
    year: "2026",
    category: "Research",
    featured: true,
  },
  {
    slug: "active-decoy",
    name: "Active Decoy",
    tagline: "Automated ITDR deception framework",
    description:
      "An Identity Threat Detection and Response framework that automatically deploys convincing Active Directory honey-objects — decoy accounts, sessions and credentials — to detect and track lateral movement. Any interaction with a decoy is high-signal by construction, since no legitimate workflow ever touches one. Deployed in a live enterprise environment for proactive threat detection.",
    stack: ["Python", "Java", "Active Directory"],
    repo: null,
    year: "2026",
    category: "Blue Team",
    featured: true,
  },
  {
    slug: "kotoamatsukami",
    name: "Kotoamatsukami",
    tagline: "Red team automation framework",
    description:
      "A modular Python framework that chains automated reconnaissance, vulnerability identification and post-exploitation into end-to-end red team workflows with minimal manual intervention. Each stage is a self-contained module, so an operator can run the full chain or drop in at any point.",
    stack: ["Python", "Automation"],
    repo: null,
    year: "2026",
    category: "Red Team",
    featured: true,
  },
  {
    slug: "shinigami-zt",
    name: "Shinigami_ZT",
    tagline: "Zero Trust OS-level AI agent",
    description:
      "An AI-driven agent that enforces Zero Trust architecture at the operating-system level, continuously evaluating access requests against learned behavioural baselines and flagging anomalous activity in real time rather than trusting a process by virtue of its identity alone.",
    stack: ["Python", "Zero Trust", "Behavioural Analysis"],
    repo: null,
    year: "2026",
    category: "Blue Team",
  },
  {
    slug: "secure-cyber-range",
    name: "Secure Cyber Range",
    tagline: "Segmented attack-defense training environment",
    description:
      "A containerised, network-segmented cyber range that simulates a realistic enterprise environment with strict Red Team and Blue Team boundaries, used to run structured attack-defense exercises and security training without either side leaking into the other's segment.",
    stack: ["Docker", "Linux", "Network Segmentation"],
    repo: null,
    year: "2025",
    category: "Infrastructure",
  },
  {
    slug: "ctf-solver-agent",
    name: "CTF Solver Agent",
    tagline: "Adaptive AI-powered CTF solving and learning framework",
    description:
      "An evidence-driven framework, in active development, for solving authorised Jeopardy-style CTF challenges (Web, Crypto, Reverse, Pwn, Forensics) and Hack The Box-style machines. The foundation built so far covers challenge intake, scoped and budgeted runs, sandboxed command execution with a live terminal, controlled tool orchestration through MCP, and independent flag verification. Implements a modular model gateway with Anthropic, OpenAI and local OpenAI-compatible adapters. Live provider integration testing remains pending. The automated solving loop, write-up storage, learning from previously solved challenges and training a locally hosted model are on the roadmap.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Valkey", "Docker", "React", "TypeScript", "MCP"],
    repo: null,
    year: "2026",
    category: "Tooling",
  },
]

export const featuredProjects = projects.filter((project) => project.featured)

export const projectCategories = Array.from(
  new Set(projects.map((project) => project.category))
).sort()
