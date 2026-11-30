/**
 * Profile Data Configuration for Abubakar Olasunkanmi Kamarudeen
 * Easily edit this file anytime to update your portfolio and resume!
 */

const profileData = {
  name: "Abubakar Olasunkanmi Kamarudeen",
  title: "Cybersecurity Finalist & Software Engineer",
  location: "Lagos, Nigeria",
  email: "kamarudeenabubakar87@gmail.com",
  github: "https://github.com/Olasunkanmi975",
  githubUsername: "Olasunkanmi975",
  linkedin: "https://www.linkedin.com/in/abubakar-kamarudeen-91b06038a/",
  status: "Available for Internships, Junior Security Analyst & Software Engineering Roles",
  bio: "Final year Cybersecurity undergraduate at Miva Open University with a strong passion for secure software development, network defense, Linux environments, and automation in Python. Experienced in diagnosing vulnerabilities, traffic inspection with Wireshark, cryptography, and containerized workflows with Docker.",
  
  stats: [
    { label: "Degree Focus", value: "B.Sc. Cybersecurity (Final Year)" },
    { label: "Cisco Certifications", value: "3 Verified Credentials" },
    { label: "Security Practice", value: "TryHackMe Active Labs" },
    { label: "Primary Language", value: "Python & Bash" }
  ],

  skills: {
    security: [
      { name: "Web Security & OWASP Top 10", level: 85 },
      { name: "Wireshark & Packet Analysis", level: 90 },
      { name: "Cryptography (AES, RSA, Hashing)", level: 80 },
      { name: "Vulnerability Assessment", level: 85 },
      { name: "Threat Modeling & Auditing", level: 75 }
    ],
    software: [
      { name: "Python (Automation, Sockets, Tooling)", level: 90 },
      { name: "Bash & Shell Scripting", level: 80 },
      { name: "Git & GitHub Version Control", level: 85 },
      { name: "Docker Containerization", level: 75 },
      { name: "HTML5 / CSS3 / JavaScript", level: 80 }
    ],
    infrastructure: [
      { name: "Linux Administration (Kali / Ubuntu / Debian)", level: 90 },
      { name: "Networking (TCP/IP, Subnetting, OSI Model)", level: 90 },
      { name: "Operating Systems Internals", level: 85 },
      { name: "Virtualization & Sandboxing", level: 80 }
    ]
  },

  certifications: [
    {
      issuer: "Cisco Networking Academy",
      title: "Introduction to Cybersecurity",
      date: "Certified",
      icon: "shield",
      description: "Fundamental cybersecurity principles, threat landscape analysis, defense technologies, and data confidentiality guidelines."
    },
    {
      issuer: "Cisco Networking Academy",
      title: "Networking Basics & Essentials",
      date: "Certified",
      icon: "network",
      description: "Network communications, TCP/IP, IP addressing (IPv4/IPv6), routing, switching, and protocol troubleshooting."
    },
    {
      issuer: "Cisco Networking Academy",
      title: "Operating Systems Architecture",
      date: "Certified",
      icon: "terminal",
      description: "Operating system components, memory management, process scheduling, system calls, and file system hierarchies."
    },
    {
      issuer: "TryHackMe",
      title: "Hands-On Cyber Labs & CTFs",
      date: "Active Practitioner",
      icon: "cpu",
      description: "Practical offensive and defensive cybersecurity labs including web exploitation, Linux privilege escalation, and network reconnaissance."
    }
  ],

  projects: [
    {
      id: "pkt-analyzer",
      title: "Network Traffic & Packet Analyzer",
      category: "security",
      description: "Real-time network packet capture and diagnostic tool built in Python. Inspects TCP, UDP, and ICMP traffic, extracts packet headers, and flags suspicious anomalous traffic patterns.",
      tech: ["Python", "Wireshark", "Scapy", "Linux", "Networking"],
      github: "https://github.com/Olasunkanmi975",
      highlights: [
        "Captures and parses live network packets over network interfaces.",
        "Detects suspicious flood and scanning signatures.",
        "Generates PCAP captures compatible with Wireshark analysis."
      ]
    },
    {
      id: "crypto-cli",
      title: "Cryptographic File Security & Hash Verifier CLI",
      category: "tools",
      description: "Command-line encryption and file integrity verification tool using modern cryptographic primitives. Protects sensitive files and detects silent data tampering.",
      tech: ["Python", "Cryptography (AES-256)", "SHA-256", "PBKDF2"],
      github: "https://github.com/Olasunkanmi975",
      highlights: [
        "Implements military-grade AES-256 symmetric encryption with PKCS7 padding.",
        "PBKDF2 key derivation with cryptographically secure random salts.",
        "Instant SHA-256 checksum generation and verification for file integrity."
      ]
    },
    {
      id: "port-scanner",
      title: "Multi-Threaded Port Scanner & Vulnerability Prober",
      category: "security",
      description: "High-performance asynchronous port scanner capable of scanning custom CIDR IP ranges, grabbing service banners, and identifying open unhardened ports.",
      tech: ["Python", "Socket API", "Bash", "Threading"],
      github: "https://github.com/Olasunkanmi975",
      highlights: [
        "Concurrent socket threading to scan 1000+ ports in seconds.",
        "Banner grabbing to detect service versions (SSH, HTTP, FTP, etc.).",
        "Clean CLI report with exportable JSON/CSV audit logs."
      ]
    },
    {
      id: "tryhackme-labs",
      title: "Hands-on Offensive & Defensive Security Labs",
      category: "labs",
      description: "Documented writeups, remediation strategies, and hands-on exercises covering OWASP Top 10 vulnerabilities, Linux privilege escalation, and reconnaissance.",
      tech: ["TryHackMe", "Kali Linux", "Burp Suite", "OWASP", "Nmap"],
      github: "https://github.com/Olasunkanmi975",
      highlights: [
        "Conducted simulated web attacks (SQLi, XSS, IDOR, CSRF) in legal sandbox environments.",
        "Performed Linux misconfiguration audits and privilege escalation maneuvers.",
        "Practiced secure coding recommendations to eliminate critical vulnerabilities."
      ]
    },
    {
      id: "docker-lab",
      title: "Containerized Microservices & Security Sandbox",
      category: "tools",
      description: "Docker-based environment designed to safely run, isolate, and test custom Python tools and vulnerable mock applications for penetration testing practice.",
      tech: ["Docker", "Linux", "Bash", "Python"],
      github: "https://github.com/Olasunkanmi975",
      highlights: [
        "Multi-stage Dockerfiles optimized for minimal attack surface.",
        "Isolated bridge networks mimicking real enterprise subnets.",
        "Automated deployment scripts in Bash."
      ]
    }
  ]
};
