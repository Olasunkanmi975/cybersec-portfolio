# Abubakar Olasunkanmi Kamarudeen - Cybersecurity & Software Portfolio

[![Deployed on Vercel](https://img.shields.io/badge/Deployment-Live%20on%20Vercel-black?style=for-the-badge&logo=vercel)](https://cybersec-portfolio-olive.vercel.app)
[![GitHub Repository](https://img.shields.io/badge/GitHub-cybersec--portfolio-181717?style=for-the-badge&logo=github)](https://github.com/Olasunkanmi975/cybersec-portfolio)

> **Executive Portfolio Website & ATS-Optimized Resume**  
> Abubakar Olasunkanmi Kamarudeen — Final Year Cybersecurity Student at Miva Open University, AI Engineer, and IT Support Specialist based in Lagos, Nigeria.

🌐 **Live Website**: [https://cybersec-portfolio-olive.vercel.app](https://cybersec-portfolio-olive.vercel.app)  
📄 **ATS Resume**: [https://cybersec-portfolio-olive.vercel.app/resume.html](https://cybersec-portfolio-olive.vercel.app/resume.html)

---

## 🚀 Key Highlights

- **Executive Engineering Portfolio (`index.html`)**: Clean, minimalist interface presenting professional experience (AI Engineer & IT Support), project case studies, core competencies, and verified credentials.
- **ATS-Optimized Resume (`resume.html` & `resume.md`)**: Single/two-page clean layout structured for seamless parsing by Applicant Tracking Systems (Workday, Greenhouse, Lever).
- **Verified Credentials & Certifications**:
  - Anthropic: *Introduction to Agent Skills*
  - Cisco Networking Academy: *Operating Systems Basics* (Verified on Credly + Certificate PDF)
  - Cisco Networking Academy: *Networking Basics* (Verified on Credly)
  - Cisco Networking Academy: *Introduction to Cybersecurity* (Verified on Credly)
  - TryHackMe: *Active Practical Cyber Labs*
- **Practical Security Tools (`/tools`)**: Working Python security scripts included directly in the repository:
  - [Multi-Threaded Port Scanner](tools/port_scanner.py) — Concurrent TCP socket scanning and service banner grabbing.
  - [Cryptographic Hash Verifier](tools/file_cipher.py) — AES-256 and SHA-256 file integrity and tampering detection.
  - [Packet Inspector](tools/packet_inspector.py) — IPv4 header parsing and network diagnostic utility.
- **Hardened Deployment Configuration (`vercel.json`)**: Configured with strict HTTP security headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`).

---

## 📁 Repository Structure

```text
cybersec-portfolio/
├── index.html            # Main portfolio page with profile portrait
├── resume.html           # Print-ready ATS resume
├── resume.md             # Plain-text markdown ATS resume
├── assets/
│   ├── avatar.jpg        # Professional headshot portrait
│   └── certificates/
│       └── operating-systems-basics.pdf # Cisco Networking Academy certificate
├── styles.css            # Minimalist dark theme styles
├── script.js             # Interaction logic & clipboard feedback
├── vercel.json           # Vercel deployment & security header rules
├── .gitignore            # Git ignore configuration
├── tools/                # Practical Python security projects
│   ├── port_scanner.py   # Multi-threaded socket port scanner & banner grabber
│   ├── file_cipher.py    # Cryptographic hash and integrity verifier
│   └── packet_inspector.py # IPv4 header decoder & packet parser
└── README.md             # Project documentation
```

---

## 💻 Local Development

To run the site locally using Python's built-in HTTP server:
```bash
python -m http.server 3000
```
Then visit `http://localhost:3000` in your web browser.

---

## 📬 Contact & Connect

- **Email**: [kamarudeenabubakar87@gmail.com](mailto:kamarudeenabubakar87@gmail.com)
- **LinkedIn**: [linkedin.com/in/abubakar-kamarudeen](https://www.linkedin.com/in/abubakar-kamarudeen-91b06038a/)
- **GitHub**: [github.com/Olasunkanmi975](https://github.com/Olasunkanmi975)
- **TryHackMe**: [tryhackme.com/p/kamzentertainer](https://tryhackme.com/p/kamzentertainer)
