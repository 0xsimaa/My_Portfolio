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
      "A Raspberry Pi 5 network assessment appliance, built during my PkCERT internship. A scanner handles discovery, port scanning and packet capture, while a separate dashboard verifies captures and writes reports with a local LLM.",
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
      "Audits a Windows host against NIST SP 800-53, ISO/IEC 27001:2022 and CIS Controls, then scores it from 0 to 100 with text and JSON reports.",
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
      "An Android app that feeds mock GPS routes to a device for privacy research and geofencing tests, with configurable speed profiles, leak detection and GPX export.",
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
      "Deploys Active Directory decoy accounts, sessions and credentials to detect lateral movement. No legitimate workflow touches a decoy, so every hit is a high-signal alert.",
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
      "A modular Python framework that chains reconnaissance, vulnerability identification and post-exploitation. Run the full chain or a single stage.",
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
      "An OS-level agent that applies Zero Trust, checking access requests against behavioural baselines and flagging anomalies in real time.",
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
      "A containerised, network-segmented range for attack-defense exercises, with strict separation between Red Team and Blue Team.",
    stack: ["Docker", "Linux", "Network Segmentation"],
    repo: null,
    year: "2025",
    category: "Infrastructure",
  },
  {
    slug: "inter-llm",
    name: "InterLLM",
    tagline: "Local AI coding assistant",
    description:
      "A Linux coding assistant that runs a local LLM inside a bubblewrap sandbox. Proposed edits are reviewed as a diff and applied only after a signed human approval, with signed undo.",
    stack: ["Python", "React", "TypeScript", "llama.cpp", "SQLite"],
    repo: "https://github.com/0xsimaa/Inter_LLM",
    year: "2026",
    category: "Tooling",
    featured: true,
  },
  {
    slug: "ctf-solver-agent",
    name: "CTF Solver Agent",
    tagline: "Adaptive AI-powered CTF solving and learning framework",
    description:
      "A framework for solving authorised CTF challenges with sandboxed execution, MCP tool orchestration and independent flag verification. In active development.",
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
