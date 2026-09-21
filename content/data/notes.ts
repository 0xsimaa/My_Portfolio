/**
 * Public study and research repositories on github.com/0xsimaa. These are
 * notes rather than shipped projects, so they live on /notes instead of the
 * projects grid. Descriptions mirror the repository descriptions on GitHub.
 */

export interface NoteRepo {
  name: string
  repo: string
  description: string
  topics: string[]
}

export const noteRepos: NoteRepo[] = [
  {
    name: "THM_Notes",
    repo: "https://github.com/0xsimaa/THM_Notes",
    description:
      "Notes and write-ups from a TryHackMe Premium journey — network security, red and blue team tactics, and broader topics such as cloud defense. Kept as a daily working reference.",
    topics: ["TryHackMe", "Red Team", "Blue Team", "Cloud"],
  },
  {
    name: "OS_Security",
    repo: "https://github.com/0xsimaa/OS_Security",
    description:
      "Hands-on operating-system security research covering kernel internals, process isolation, privilege escalation and system hardening — documented through university coursework and independent practice.",
    topics: ["Kernel", "Privilege Escalation", "Hardening"],
  },
  {
    name: "CC_Study_Notes",
    repo: "https://github.com/0xsimaa/CC_Study_Notes",
    description:
      "Structured study notes for the ISC2 Certified in Cybersecurity certification, covering security principles, network security, access control and incident response.",
    topics: ["ISC2 CC", "Access Control", "Incident Response"],
  },
]
