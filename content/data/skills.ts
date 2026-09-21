/**
 * Skill groups, mirroring the TECHNICAL SKILLS block of the CV. Add a tool by
 * dropping a string into the right group — the About page renders every group
 * generically.
 */

export interface SkillGroup {
  title: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    items: ["C", "C++", "C#", "Python", "Bash", "PowerShell", "x86 Assembly"],
  },
  {
    title: "Operating Systems",
    items: ["Kali Linux", "Ubuntu Linux", "Windows"],
  },
  {
    title: "Offensive Tooling",
    items: [
      "Nmap",
      "Burp Suite",
      "Metasploit",
      "sqlmap",
      "Gobuster",
      "Hashcat",
      "Nuclei",
      "Subfinder",
      "Searchsploit",
      "LinPEAS",
      "BloodHound",
      "Impacket",
      "CrackMapExec",
    ],
  },
  {
    title: "Defensive & Analysis",
    items: ["Wireshark", "Wazuh", "OpenVAS", "Scapy", "pyshark"],
  },
  {
    title: "Other Tooling",
    items: ["Git", "Docker", "VirtualBox", "VMware", "Tor", "LaTeX"],
  },
]
