# Abubakar Olasunkanmi Kamarudeen - Cybersecurity & Software Portfolio

> **Full Package Portfolio Website & ATS-Optimized Resume**  
> Designed for Abubakar Olasunkanmi Kamarudeen — Final Year Cybersecurity Student at Miva Open University, Software Engineer, and Network Defense Practitioner based in Lagos, Nigeria.

---

## 🚀 Features

- **Interactive Cybersecurity Terminal**: Integrated retro-modern web terminal widget with interactive commands (`whoami`, `skills`, `projects`, `certs`, `contact`, `resume`).
- **ATS-Compliant Resume (`resume.html` & `resume.md`)**:
  - Executive layout tested for applicant tracking systems.
  - Built-in `@media print` CSS: Press **"Save as PDF / Print"** for a clean, perfectly aligned PDF export.
  - Plain-text markdown version ready for pasting into Workday, Lever, and Greenhouse.
- **Skills Matrix**: Categorized across Security & Analysis, Software & Scripting, and Systems/Infrastructure with animated skill proficiency bars.
- **Interactive Project Filtering**: Switch between all projects, security analysis, Python utilities, and CTF/lab writeups.
- **Single Config File (`data.js`)**: Update your bio, links, projects, and skills in one central file without writing HTML.
- **Production-Ready Python Tools (`/tools`)**: Included working Python security scripts (Multi-threaded Port Scanner, Cryptographic Hash Verifier, Packet Inspector) showcasing real code right inside this repository.
- **Vercel Optimized (`vercel.json`)**: Preconfigured for instant Vercel deployment with enterprise-grade HTTP security headers (CSP, HSTS, X-Frame-Options).

---

## 📁 Project Structure

```text
portfolio/
├── index.html            # Main interactive portfolio page
├── resume.html           # Print-ready ATS resume with 1-click PDF export
├── resume.md             # Clean ATS Markdown resume
├── styles.css            # Responsive dark cyber aesthetic styling
├── script.js             # Interactive terminal, project filters, toast notifications
├── data.js               # Central profile configuration
├── vercel.json           # Vercel deployment & security header rules
├── .gitignore            # Git ignore rules
├── tools/                # Practical Python security projects
│   ├── port_scanner.py   # Multi-threaded socket port scanner & banner grabber
│   ├── file_cipher.py    # Cryptographic hash and integrity verifier
│   └── packet_inspector.py # IPv4 header decoder & packet parser
└── README.md             # Documentation and deployment guide
```

---

## 💻 How to Preview Locally

### Option 1: Double-click
Double-click `index.html` or `resume.html` in your file explorer to open it in Chrome, Edge, or Firefox.

### Option 2: Local Python Web Server (Recommended)
Open PowerShell or your terminal in this folder and run:
```bash
python -m http.server 3000
```
Then open your browser and navigate to:
```text
http://localhost:3000
```

---

## 🌐 How to Deploy on Vercel (Free & Instant)

You can deploy this website to Vercel in 2 minutes:

### Method A: Via GitHub (Recommended for automatic updates)
1. Initialize git and commit your files:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Cybersecurity portfolio and ATS resume"
   ```
2. Create a new repository on your GitHub account (`https://github.com/new`) named `portfolio` or `cybersec-portfolio`.
3. Push your repository:
   ```bash
   git branch -M main
   git remote add origin https://github.com/Olasunkanmi975/cybersec-portfolio.git
   git push -u origin main
   ```
4. Go to [vercel.com](https://vercel.com) &rarr; Click **"Add New Project"** &rarr; Select your GitHub repository &rarr; Click **"Deploy"**.
5. Vercel will immediately build and give you a live production URL (e.g. `https://cybersec-portfolio.vercel.app`)! Every time you `git push`, Vercel updates your live site automatically.

### Method B: Via Vercel CLI
Run the following in PowerShell:
```bash
npx vercel
```
Follow the short on-screen prompts (login, select project name, confirm settings) and your site is live!

---

## 🖨️ How to Export Your ATS Resume to PDF

1. Open `resume.html` in Chrome, Brave, or Edge.
2. Click the **"Save as PDF / Print"** button at the top right (or press `Ctrl + P`).
3. Set **Destination** to: `Save as PDF`.
4. Ensure **Margins** is set to `Default` and **Background graphics** is checked.
5. Click **Save** to generate your PDF resume ready for job applications!

---

## 🛠️ How to Customize

To change any projects, skills, or links in the future:
- Open `data.js` and edit the values. Your portfolio updates dynamically!
