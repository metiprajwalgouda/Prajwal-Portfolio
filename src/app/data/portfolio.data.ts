export interface ProfileInfo {
  name: string;
  handle: string;
  title: string;
  roles: string[];
  tagline: string;
  bio: string;
  location: string;
  availability: string;
  email: string;
  phone: string;
  whatsapp: string;
  socials: {
    github: string;
    linkedin: string;
    tryhackme: string;
  };
}

export interface StatMetric {
  label: string;
  value: string;
  detail: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  code: string;
  description: string;
  tools: { name: string; level: 'Core' | 'Proficient' | 'Familiar' }[];
}

export type ProjectCategory = 'All' | 'Blue Team' | 'AppSec' | 'Research' | 'Frontend';

export interface SecurityProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  severityBadge: string;
  scope: string;
  year: string;
  summary: string;
  impact: string;
  stack: string[];
  methodology: string[];
  findings: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  status: 'Verified';
  date: string;
  credentialId: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  type: 'Education' | 'CTF & Forensics' | 'Hackathon';
  highlights: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'G Prajwal Meti',
    handle: 'metiprajwalg',
    title: 'Final-Year B.Tech CSE Student · Cybersecurity',
    roles: [
      'SOC Analyst & Log Monitoring',
      'NOC Engineer & Network Troubleshooting',
      'IAM & Access Control',
      'Cloud Security & Entry-Level Cybersecurity',
    ],
    tagline:
      'Final-year B.Tech CSE student looking for entry-level opportunities in SOC, NOC, IAM, Cloud Security, and Cybersecurity.',
    bio: 'I am a final-year Computer Science student at Alliance University, Bangalore (2023–2027). I build practical security skills through authorized labs, TryHackMe practice, and personal projects. For each project, I focus on understanding the problem, testing and documenting what I did step by step, and explaining the result clearly. My target roles include SOC Analyst, NOC Engineer, IAM, Cloud Security, and other entry-level cybersecurity positions.',
    location: 'Bangalore, India',
    availability: 'OPEN TO 2027 ENTRY-LEVEL SOC, NOC, IAM & CLOUD SECURITY ROLES',
    email: 'metiprajwal2005@gmail.com',
    phone: '+91-9880640064',
    whatsapp: 'https://wa.me/919880640064',
    socials: {
      github: 'https://github.com/metiprajwalgouda',
      linkedin: 'https://www.linkedin.com/in/metiprajwal/',
      tryhackme: 'https://tryhackme.com/p/metiprajwalg',
    },
  } satisfies ProfileInfo,

  stats: [
    { label: 'Target Track', value: 'SOC · IAM', detail: 'SOC, NOC, IAM & Cloud Security' },
    { label: 'Projects & Labs', value: '5', detail: 'PopTech, Zero Trust SQL, Zabbix & AWS' },
    { label: 'Verified Certifications', value: '5', detail: 'SC-900, OCI Networking, IBM & NPTEL' },
    { label: 'B.Tech CSE CGPA', value: '8.1', detail: 'Alliance University (2023–2027)' },
  ] satisfies StatMetric[],

  skills: [
    {
      id: 'noc',
      title: 'SOC & NOC Monitoring',
      code: 'MOD-01 // SOC & NOC',
      description: 'Host availability, threshold tuning, log correlation, and incident-response drills across Linux and Windows.',
      tools: [
        { name: 'Zabbix 7.0', level: 'Core' },
        { name: 'SNMP Monitoring', level: 'Core' },
        { name: 'journalctl / /var/log', level: 'Core' },
        { name: 'SMTP / Telegram Alerts', level: 'Core' },
        { name: 'Incident Response', level: 'Proficient' },
        { name: 'systemd Services', level: 'Proficient' },
      ],
    },
    {
      id: 'security',
      title: 'IAM & Cloud Security (AWS)',
      code: 'MOD-02 // IAM & CLOUD',
      description: 'Least-privilege IAM policies, OWASP Top 10 defenses, AuthN vs AuthZ, cryptography, and compliance fundamentals.',
      tools: [
        { name: 'AWS S3 & IAM', level: 'Core' },
        { name: 'Least Privilege & AuthZ', level: 'Core' },
        { name: 'OWASP Top 10', level: 'Core' },
        { name: 'AES-256 / PKI / TLS', level: 'Proficient' },
        { name: 'NIST & GDPR Basics', level: 'Proficient' },
        { name: 'Nmap & Hydra (Labs)', level: 'Proficient' },
      ],
    },
    {
      id: 'networking',
      title: 'Networking & PCAP Forensics',
      code: 'MOD-03 // NET & FORENSICS',
      description: 'Packet capture analysis, HTTP exfiltration investigation, subnetting, and CTF forensics.',
      tools: [
        { name: 'Wireshark', level: 'Core' },
        { name: 'tcpdump', level: 'Core' },
        { name: 'TCP/IP & DNS', level: 'Core' },
        { name: 'Subnetting / CIDR / NAT', level: 'Core' },
        { name: 'Cisco Packet Tracer', level: 'Proficient' },
        { name: 'CyberChef / Stegside', level: 'Proficient' },
      ],
    },
    {
      id: 'dev',
      title: 'Scripting & Platforms',
      code: 'MOD-04 // CODE',
      description: 'Building REST APIs, encrypted storage workflows, Android auth, and ML threat classifiers.',
      tools: [
        { name: 'Python (Flask / FastAPI)', level: 'Core' },
        { name: 'C / C++ / SQL', level: 'Core' },
        { name: 'Linux & Windows', level: 'Core' },
        { name: 'MySQL / MongoDB', level: 'Proficient' },
        { name: 'Supabase / Room DB', level: 'Proficient' },
        { name: 'VS Code / Postman / Git', level: 'Core' },
      ],
    },
  ] satisfies SkillCategory[],

  projects: [
    {
      id: 'poptech-ecommerce',
      title: 'PopTech — E-Commerce & Gadget Storefront',
      category: 'Frontend',
      severityBadge: 'FRONTEND · LIVE',
      scope: 'Deployed Web App',
      year: '2026',
      summary:
        'Built and deployed a modern e-commerce and gadget storefront web application using React, hosted live on Vercel.',
      impact: 'Delivers a responsive product browsing and shopping interface with live deployment.',
      stack: ['React', 'JavaScript', 'CSS', 'Vercel'],
      methodology: [
        'Designed a clean, responsive gadget storefront UI for browsing products across devices.',
        'Deployed the production frontend build on Vercel for fast public access.',
      ],
      findings: [
        'Live storefront accessible at poptech-green.vercel.app with source hosted on GitHub.',
      ],
      githubUrl: 'https://github.com/metiprajwalgouda/React-frontend',
      liveUrl: 'https://poptech-green.vercel.app/',
    },
    {
      id: 'noc-zabbix-lab',
      title: 'NOC + Security Monitoring Lab',
      category: 'Blue Team',
      severityBadge: 'NOC & DETECTION',
      scope: 'Authorized 3-VM Lab',
      year: '11/2026',
      summary:
        'Built a 3-VM monitoring lab (Ubuntu, Windows Server 2025, Kali) using Zabbix 7.0 to watch host health and catch login attacks.',
      impact: 'Detected live SSH brute-force attempts and sent instant email and Telegram alerts.',
      stack: ['Zabbix 7.0', 'VirtualBox', 'Linux', 'Windows Server 2025', 'Nmap', 'Hydra'],
      methodology: [
        'Connected Ubuntu and Windows Server VMs to Zabbix 7.0 on an isolated lab network.',
        'Set up email and Telegram alerts and tuned thresholds to cut down false alarms.',
      ],
      findings: [
        'Successfully caught simulated Nmap scans and Hydra SSH brute-force attacks in real time.',
      ],
      githubUrl: undefined,
    },
    {
      id: 'secure-file-upload-aws',
      title: 'Secure File Upload (AWS S3 + IAM)',
      category: 'AppSec',
      severityBadge: 'CLOUD & IAM',
      scope: 'Personal AWS Sandbox',
      year: '03/2026',
      summary:
        'Created a Flask file upload app backed by AWS S3 where IAM roles and bucket policies block unauthorized access.',
      impact: 'Ensured only permitted users can upload, download, or delete files.',
      stack: ['Python', 'Flask', 'AWS S3', 'AWS IAM'],
      methodology: [
        'Configured AWS IAM roles and S3 bucket policies following least-privilege rules.',
        'Built and tested a Flask REST API for upload, download, and delete actions.',
      ],
      findings: [
        'Verified that unauthorized requests are blocked at both the API and AWS policy levels.',
      ],
      githubUrl: undefined,
    },
    {
      id: 'zero-trust-sql-resilience',
      title: 'Zero Trust Framework for Cyber Attack Resilience in SQL Server',
      category: 'AppSec',
      severityBadge: 'ONGOING PROJECT',
      scope: 'Ongoing Research & Lab',
      year: '2026–2027',
      summary:
        'An ongoing Zero Trust monitoring project helping small businesses keep AI-built apps and SQL Server databases secure.',
      impact: 'Monitors app and database behavior and suggests security fixes when protections are missing.',
      stack: ['Zero Trust', 'SQL Server', 'App Monitoring', 'Least Privilege'],
      methodology: [
        'Monitors AI-generated apps and SQL Server access using Zero Trust checks.',
        'Flags weak permissions or missing controls when no security team is available.',
      ],
      findings: [
        'Provides clear, step-by-step security recommendations to harden SQL Server against attacks.',
      ],
      githubUrl: undefined,
    },
    {
      id: 'ai-revenue-recovery',
      title: 'AI Revenue Recovery Agent (Razorpay Buildathon)',
      category: 'Research',
      severityBadge: 'GUARDRAILED AI',
      scope: 'Razorpay AI Buildathon',
      year: '09/2026',
      summary:
        'Built a payment recovery agent with strict safety guardrails, human approval steps, and full audit logs.',
      impact: 'Safely automated failed-payment follow-ups while logging every decision.',
      stack: ['Python', 'FastAPI', 'SQLAlchemy', 'Razorpay API', 'Gemini LLM'],
      methodology: [
        'Used rule-based checks with Gemini LLM fallback, risk escalation, and human approval.',
        'Connected Razorpay webhooks with email, SMS, and voice outreach.',
      ],
      findings: [
        'Keep high-risk actions under human review with complete audit trails.',
      ],
      githubUrl: undefined,
    },
  ] satisfies SecurityProject[],

  certifications: [
    {
      name: 'SC-900: Microsoft Security, Compliance, and Identity Fundamentals',
      issuer: 'Microsoft',
      status: 'Verified',
      date: 'Verified',
      credentialId: 'MICROSOFT-SC900',
    },
    {
      name: 'Oracle Cloud Infrastructure 2025 Certified Networking Professional',
      issuer: 'Oracle',
      status: 'Verified',
      date: '2025',
      credentialId: 'OCI-2025-NET',
    },
    {
      name: 'Introduction to Cybersecurity Tools & Cyberattacks',
      issuer: 'IBM',
      status: 'Verified',
      date: 'Verified',
      credentialId: 'IBM-CYBER-TOOLS',
    },
    {
      name: 'Introduction to Machine Learning',
      issuer: 'NPTEL',
      status: 'Verified',
      date: '2025',
      credentialId: 'NPTEL-ML-2025',
    },
    {
      name: 'Compiler Design',
      issuer: 'NPTEL',
      status: 'Verified',
      date: '2026',
      credentialId: 'NPTEL-CD-2026',
    },
  ] satisfies Certification[],

  experience: [
    {
      role: 'EC-Council CTF Workshop — Forensics & Traffic Analysis',
      organization: 'EC-Council Workshop',
      period: 'Hands-On Security',
      type: 'CTF & Forensics',
      highlights: [
        'Performed network traffic analysis with Wireshark to investigate HTTP traffic and detect data exfiltration in PCAP files.',
        'Solved image and audio steganography challenges using CyberChef and Stegside.',
      ],
    },
    {
      role: 'B.Tech in Computer Science & Engineering (CGPA: 8.1)',
      organization: 'Alliance University, Bangalore',
      period: '09/2023 – 07/2027',
      type: 'Education',
      highlights: [
        'Final-year CSE student focusing on SOC monitoring, NOC operations, IAM, and Cloud Security.',
        'Built hands-on security labs spanning Zabbix 7.0 monitoring, AWS S3/IAM hardening, and AES-256 encryption.',
      ],
    },
    {
      role: 'Smart India Hackathon (SIH) & Razorpay AI Buildathon',
      organization: 'Alliance University, Bengaluru / Razorpay',
      period: '2025 – 2026',
      type: 'Hackathon',
      highlights: [
        'SIH (09/2025 – 10/2025): Collaborated with a 5-member team to design and develop a digital learning platform targeting rural schools.',
        'Razorpay AI Buildathon (09/2026): Built the AI Revenue Recovery Agent with FastAPI, Gemini LLM, guardrails, and full audit logging.',
      ],
    },
    {
      role: '12th Grade — PCMB (80.06%)',
      organization: 'Vasishta PU College, Bellary',
      period: '07/2021 – 04/2023',
      type: 'Education',
      highlights: [
        'Completed Pre-University studies in Physics, Chemistry, Mathematics, and Biology.',
      ],
    },
  ] satisfies ExperienceItem[],
};
