export interface CredentialAssetItem {
  id: number;
  src: string;
  title: string;
  issuer: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  highlights: string[];
  color: "emerald" | "cyan" | "violet";
  active: boolean;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "1",
    role: "Network Operations Center Engineer",
    organization: "Cloud Omnium Ltd.",
    period: "Nov 2026 – Present",
    type: "On-site, Full-time",
    highlights: [
      "Monitor network infrastructure, connectivity, and service availability.",
      "Perform network monitoring, incident handling, and technical support.",
      "Support network reliability, uptime, and efficient service operations.",
    ],
    color: "emerald",
    active: true,
  },
  {
    id: "2",
    role: "Security Researcher",
    organization: "HackerOne & Bugcrowd",
    period: "Jan 2025 – Present",
    type: "Remote, Part-time",
    highlights: [
      "Identify and validate vulnerabilities in web applications.",
      "Develop proof-of-concept demonstrations and report findings responsibly.",
      "Provide technical details and remediation recommendations.",
    ],
    color: "cyan",
    active: true,
  },
  {
    id: "3",
    role: "Network & Infrastructure Engineer",
    organization: "Sasthotech",
    period: "Jul 2026 – Oct 2026",
    type: "On-site, Full-time",
    highlights: [
      "Troubleshoot network infrastructure, IT systems, and enterprise connectivity.",
      "Configure and maintain network devices, hardware, software, and IT infrastructure.",
      "Monitor network performance and resolve technical issues.",
    ],
    color: "violet",
    active: false,
  },
  {
    id: "4",
    role: "Junior Cybersecurity Engineer",
    organization: "Aspire Tech Services and Solutions Corp. (USA)",
    period: "Oct 2025 – Jul 2026",
    type: "Remote, Full-time",
    highlights: [
      "Contributed to remote cybersecurity projects and security assessments.",
      "Prepared technical bids, proposals, and project documentation.",
      "Performed threat analysis and collaborated with international teams.",
    ],
    color: "emerald",
    active: false,
  },
];

const CERTIFICATE_FILES: { file: string; title: string; issuer: string }[] = [
  { file: "Screenshot 2026-11-26 234341.png", title: "Technical Support Fundamentals", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 234549.png", title: "Use AI as a Creative or Expert Partner", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 234627.png", title: "Speed Up Data Analysis and Presentation Building", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 234709.png", title: "Design Prompts for Everyday Work Tasks", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 234740.png", title: "Start Writing Prompts like a Pro", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 234903.png", title: "Google Prompting Essentials", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 235049.png", title: "Google Cybersecurity Professional Certificate", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 235139.png", title: "Foundations of Cybersecurity", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 235212.png", title: "Play It Safe: Manage Security Risks", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 235248.png", title: "Connect and Protect: Networks and Network Security", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 235324.png", title: "Tools of the Trade: Linux and SQL", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 235357.png", title: "Assets, Threats, and Vulnerabilities", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 235438.png", title: "Sound the Alarm: Detection and Response", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 235513.png", title: "Automate Cybersecurity Tasks with Python", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-26 235547.png", title: "Put It to Work: Prepare for Cybersecurity Jobs", issuer: "Google / Coursera" },
  { file: "Screenshot 2026-11-27 000432.png", title: "Cybersecurity Fundamentals", issuer: "IBM SkillsBuild" },
  { file: "Screenshot 2026-11-27 001352.png", title: "Securing API Servers (2 hours)", issuer: "APIsec University" },
  { file: "Screenshot 2026-11-27 001428.png", title: "Networking Basics", issuer: "Cisco Networking Academy" },
  { file: "Screenshot 2026-11-27 001452.png", title: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy" },
  { file: "Screenshot 2026-11-27 001557.png", title: "Google Prompting Essentials (Credly)", issuer: "Coursera" },
  { file: "Screenshot 2026-11-27 001750.png", title: "Google Cybersecurity Certificate V2", issuer: "Coursera" },
  { file: "Screenshot 2026-11-27 002338.png", title: "Introduction to Critical Infrastructure Protection (ICIP)", issuer: "OPSWAT Academy" },
  { file: "Screenshot 2026-11-27 002644.png", title: "Linux Terminal for Beginners", issuer: "Udemy" },
  { file: "Screenshot 2026-11-27 002658.png", title: "Cyber Security Fundamentals in Bangla", issuer: "Udemy" },
  { file: "Screenshot 2026-11-27 002712.png", title: "Ethical Hacking: File Inclusion", issuer: "Udemy" },
  { file: "Screenshot 2026-11-27 002723.png", title: "Computer Networks Fundamentals", issuer: "Udemy" },
  { file: "Screenshot 2026-11-27 002737.png", title: "Linux Command Line", issuer: "Udemy" },
  { file: "Screenshot 2026-11-27 002749.png", title: "PHP REST API Cybersecurity", issuer: "Udemy" },
  { file: "Screenshot 2026-11-27 002800.png", title: "Linux Modules", issuer: "Udemy" },
  { file: "Screenshot 2026-11-27 002822.png", title: "Linux 100: Fundamentals", issuer: "TCM Security" },
  { file: "Screenshot 2026-11-27 002925.png", title: "Cyber Hygiene Training", issuer: "Asia Foundation & SAJIDA" },
  { file: "Screenshot 2026-11-27 002947.png", title: "Fundamentals of Network Defense", issuer: "Securium Academy" },
  { file: "Screenshot 2026-11-27 003004.png", title: "GDPR Compliance: Protecting Data in the Digital Age", issuer: "Business Automation Ltd." },
  { file: "Screenshot 2026-11-27 003030.png", title: "ChatGPT for Cybersecurity", issuer: "Simplilearn SkillUP" },
];

export const CERTIFICATES: CredentialAssetItem[] = CERTIFICATE_FILES.map((item, idx) => ({
  id: idx + 1,
  src: `/certificates/${encodeURIComponent(item.file)}`,
  title: item.title,
  issuer: item.issuer,
}));

export const BADGES: CredentialAssetItem[] = [
  {
    id: 1,
    src: `/badges/${encodeURIComponent("google-cybersecurity-professional-certificate-v2.png")}`,
    title: "Google Cybersecurity Certificate",
    issuer: "Google / Coursera",
  },
  {
    id: 2,
    src: `/badges/${encodeURIComponent("opswat-introduction-to-critical-infrastructure-protection-icip.png")}`,
    title: "Introduction to Critical Infrastructure Protection (ICIP)",
    issuer: "OPSWAT Academy",
  },
  {
    id: 3,
    src: `/badges/${encodeURIComponent("cybersecurity-fundamentals (1).png")}`,
    title: "Cybersecurity Fundamentals",
    issuer: "IBM SkillsBuild",
  },
  {
    id: 4,
    src: `/badges/${encodeURIComponent("cybersecurity-fundamentals (2).png")}`,
    title: "Cybersecurity Fundamentals",
    issuer: "IBM SkillsBuild",
  },
  {
    id: 5,
    src: `/badges/${encodeURIComponent("introduction-to-cybersecurity.png")}`,
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
  },
  {
    id: 6,
    src: `/badges/${encodeURIComponent("networking-basics.png")}`,
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
  },
  {
    id: 7,
    src: `/badges/${encodeURIComponent("securing-api-servers-2-hours.png")}`,
    title: "Securing API Servers",
    issuer: "APIsec University",
  },
  {
    id: 8,
    src: `/badges/${encodeURIComponent("google-prompting-essentials.1.png")}`,
    title: "Google Prompting Essentials",
    issuer: "Google / Coursera",
  },
];
