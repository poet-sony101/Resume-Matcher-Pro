# Resume Matcher Pro — Desktop Edition 🚀

> An enhanced, privacy-first, zero-friction desktop alternative to `resumematcher.fyi`.

Resume Matcher Pro runs completely locally on your desktop. It reverse-engineers modern Applicant Tracking Systems (ATS) to compare your resume against any Job Description, provides real-time multi-dimensional scoring, highlights keyword gaps with synonym awareness, audits formatting health, and generates high-impact bullet points using Google's **XYZ Formula** (*Accomplished [X] as measured by [Y] by doing [Z]*).

---

## 🌟 Why This Is Better Than resumematcher.fyi

| Feature | Original Resume Matcher | **Resume Matcher Pro (Desktop)** |
| :--- | :--- | :--- |
| **Setup & Complexity** | Requires uv, python, node, qdrant vector DB, 2 terminals | **Zero setup**: Single command / double-click `start-desktop.bat` |
| **Workflow** | Static batch reports | **Live Interactive Workspace**: Edit text & see ATS scores update live |
| **Data Privacy** | Complex cloud / vector configuration | **100% Local**: No resumes or data sent to external servers |
| **Scoring Depth** | Basic TF-IDF / cosine text similarity | **Multi-dimensional ATS scoring**: Hard Skills, Soft Skills, Seniority, Education, and Formatting Audit |
| **Synonym Awareness** | Exact match only | **Smart canonical mapping**: (e.g., `k8s` ↔ `Kubernetes`, `Postgres` ↔ `PostgreSQL`, `TS` ↔ `TypeScript`) |
| **Actionable Rewriter** | Vague suggestions | **Google XYZ Formula Bullet Generator**: Tailored to missing skills with 1-click insert |
| **ATS Health Audit** | Limited formatting warnings | **Full Diagnostics**: Contact info detection, action verb counter, weak buzzword flags, word/bullet density |
| **Job Application Tracker** | None | **Built-in Local Tracker**: Track different versions, roles, dates, and ATS scores |

---

## ⚡ Quick Start (Windows Desktop)

### Option 1: Double-Click Launcher (Recommended)
Simply double-click the **`start-desktop.bat`** file in the project directory:
```
C:\Users\Dell\.gemini\antigravity\scratch\resume-matcher-desktop\start-desktop.bat
```
This automatically starts the local engine and opens `http://localhost:5000` in your default browser.

### Option 2: Command Line
Open PowerShell or Command Prompt:
```powershell
cd C:\Users\Dell\.gemini\antigravity\scratch\resume-matcher-desktop
npm start
```
Then navigate to `http://localhost:5000`.

---

## 🛠 Key Features

1. **Multi-Vector ATS Match Engine (0 - 100%)**:
   - **Hard Technical Skills (40%)**: Languages, frameworks, cloud platforms, DevOps, databases.
   - **Soft Skills & Leadership (15%)**: Communication, cross-functional collaboration, mentorship, problem solving.
   - **Experience Alignment (15%)**: Extracts candidate years vs JD required years.
   - **Education & Credentials (10%)**: Degrees (B.S., M.S., Ph.D.) and certifications.
   - **Formatting & Readability (20%)**: Bullet density, action verbs, contact information completeness.

2. **Drag & Drop Document Parser**:
   - Accepts `.pdf`, `.docx`, and `.txt` files directly.
   - Automatically extracts raw text, detects contact info (email, phone, LinkedIn, GitHub), and structures sections.

3. **Keyword Gap Analyzer**:
   - Filter by: **Missing Critical** (high frequency in JD), **Missing Bonus**, and **Matched**.
   - Hover to inspect exact mention counts in JD vs Resume.
   - Click any missing skill to immediately open the STAR / XYZ bullet generator or insert it into your resume.

4. **Google XYZ Bullet Point Generator**:
   - Transforms missing keywords into 3 battle-tested accomplishment bullets:
     - *Performance & Latency Optimization*
     - *Enterprise Scalability & Architecture*
     - *Cross-Functional Business Delivery*

5. **Tailored Cover Letter Generator**:
   - Generates a customized, ATS-aligned cover letter tailored to the target company and job title in one click.

6. **ATS Clean Export**:
   - Export your optimized resume as Plain Text (`.txt`) for maximum ATS compatibility, Markdown (`.md`), or Print PDF.

7. **Local Application Tracker**:
   - Save your job applications locally with target company, role, ATS match score, and status (`Drafting`, `Applied`, `Interviewing`, `Offer Received`).
