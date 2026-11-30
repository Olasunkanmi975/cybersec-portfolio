# Abubakar Olasunkanmi Kamarudeen - Cybersecurity & Software Portfolio

> **Executive Portfolio Website & ATS-Optimized Resume**  
> Tailored for Abubakar Olasunkanmi Kamarudeen — Final Year Cybersecurity Student at Miva Open University, Software Engineer, and Network Defense Practitioner based in Lagos, Nigeria.

---

## 🚀 Overview & Features

- **Modern Minimalist Portfolio (`index.html`)**: Clean, high-contrast engineering design focused on case studies, technical competencies, and verified credentials.
- **ATS-Compliant Resume (`resume.html` & `resume.md`)**:
  - Executive layout tested for applicant tracking systems (Workday, Lever, Greenhouse).
  - Built-in `@media print` CSS: Press **"Save as PDF / Print"** for a clean, single-page or two-page PDF export.
- **Engineering Case Studies**: Detailed breakdowns of real projects with architecture summaries, technical bullets, and direct code links.
- **Production-Ready Python Tools (`/tools`)**: Working Python security tools ([Multi-Threaded Port Scanner](tools/port_scanner.py), [Cryptographic Hash Verifier](tools/file_cipher.py), and [Packet Inspector](tools/packet_inspector.py)).
- **Vercel Optimized (`vercel.json`)**: Preconfigured for instant Vercel deployment with enterprise-grade HTTP security headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`).

---

## 📁 Repository Structure

```text
cybersec-portfolio/
├── index.html            # Main portfolio page (clean executive layout)
├── resume.html           # Print-ready ATS resume with 1-click PDF export
├── resume.md             # Plain-text markdown ATS resume
├── styles.css            # Minimalist dark theme styles
├── script.js             # Interaction logic & toast feedback
├── vercel.json           # Vercel deployment & security header rules
├── .gitignore            # Git ignore configuration
├── tools/                # Practical Python security projects
│   ├── port_scanner.py   # Multi-threaded socket port scanner & banner grabber
│   ├── file_cipher.py    # Cryptographic hash and integrity verifier
│   └── packet_inspector.py # IPv4 header decoder & packet parser
└── README.md             # Project documentation
```

---

## 💻 Local Preview

Open PowerShell in this directory:
```bash
python -m http.server 3000
```
Navigate to: `http://localhost:3000`

---

## 🌐 Deploy to Vercel

1. Go to [vercel.com](https://vercel.com).
2. Click **"Add New Project"** &rarr; Select **`cybersec-portfolio`** from your GitHub repositories.
3. Click **"Deploy"** (no build settings needed for static sites).
4. Vercel will host your site live with automatic continuous deployment on every `git push`!

---

## 🖨️ Exporting Your ATS Resume to PDF

1. Open `resume.html` in Chrome or Edge.
2. Click **"Save as PDF / Print"** (or press `Ctrl + P`).
3. Set destination to **Save as PDF** and click **Save**.
