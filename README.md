# Abubakar Olasunkanmi Kamarudeen - Cybersecurity & Software Portfolio

[![Deployed on Vercel](https://img.shields.io/badge/Deployment-Live%20on%20Vercel-black?style=for-the-badge&logo=vercel)](https://cybersec-portfolio.vercel.app)
[![GitHub Repository](https://img.shields.io/badge/GitHub-cybersec--portfolio-181717?style=for-the-badge&logo=github)](https://github.com/Olasunkanmi975/cybersec-portfolio)

> **Executive Portfolio Website & ATS-Optimized Resume**  
> Tailored for Abubakar Olasunkanmi Kamarudeen — Final Year Cybersecurity Student at Miva Open University, Software Engineer, and Network Defense Practitioner based in Lagos, Nigeria.

🌐 **Live Website**: [https://cybersec-portfolio.vercel.app](https://cybersec-portfolio.vercel.app)  
📄 **ATS Resume**: [https://cybersec-portfolio.vercel.app/resume.html](https://cybersec-portfolio.vercel.app/resume.html)

---

## 🚀 Key Features

- **Executive Engineering Portfolio (`index.html`)**: Clean, high-contrast, minimalist interface showcasing project case studies, core technical competencies, and verified credentials.
- **ATS-Optimized Resume (`resume.html` & `resume.md`)**:
  - Executive layout tested against ATS parsing engines (Workday, Lever, Greenhouse).
  - Built-in `@media print` CSS: Press **"Save as PDF / Print"** for a clean, single or two-page PDF export.
  - Plain-text markdown version included for quick portal paste.
- **Practical Python Tools (`/tools`)**: Production-ready security scripts included directly in the repository:
  - [Multi-Threaded Port Scanner](tools/port_scanner.py) — Concurrent TCP socket scanning and banner grabbing.
  - [Cryptographic Hash Verifier](tools/file_cipher.py) — AES-256-CBC and SHA-256 chunked file integrity checking.
  - [Packet Inspector](tools/packet_inspector.py) — IPv4 header parsing and network diagnostic utility.
- **Hardened Vercel Configuration (`vercel.json`)**: Configured with strict HTTP security headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`).

---

## 📁 Repository Structure

```text
cybersec-portfolio/
├── index.html            # Main portfolio page (clean executive layout)
├── resume.html           # Print-ready ATS resume with 1-click PDF export
├── resume.md             # Plain-text markdown ATS resume
├── styles.css            # Minimalist dark theme styles
├── script.js             # Interaction logic & clipboard feedback
├── vercel.json           # Vercel deployment & security header rules
├── .gitignore            # Git ignore configuration
├── tools/                # Practical Python security projects
│   ├── port_scanner.py   # Multi-threaded socket port scanner & banner grabber
│   ├── file_cipher.py    # Cryptographic hash and integrity verifier
│   └── packet_inspector.py # IPv4 header decoder & packet parser
└── README.md             # Project documentation & live links
```

---

## 🌐 Live Deployment & Continuous Delivery

This project is deployed live on **Vercel** with automatic continuous delivery enabled:
- **Production URL**: [https://cybersec-portfolio.vercel.app](https://cybersec-portfolio.vercel.app)
- **Automatic Updates**: Any commit pushed to the `main` branch automatically triggers an instant production build and deployment.

To push new updates anytime:
```bash
git add .
git commit -m "feat: update projects and certifications"
git push origin main
```

---

## 💻 Local Preview

To run the site locally using Python's built-in HTTP server:
```bash
python -m http.server 3000
```
Then visit `http://localhost:3000` in your web browser.

---

## 🖨️ Exporting Your ATS Resume to PDF

1. Visit [resume.html](https://cybersec-portfolio.vercel.app/resume.html) or open it locally.
2. Click **"Save as PDF / Print"** (or press `Ctrl + P`).
3. Set destination to **Save as PDF** and click **Save**.
