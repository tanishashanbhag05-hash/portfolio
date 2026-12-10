# Tanishaa Shanbhag — Portfolio, Resume & Bio-data

Multi-page static website built with semantic **HTML5**, **CSS3**, **JavaScript**, and **jQuery** for Programming Assignment 1 (5th Semester B.E. CSE).

## Pages Included

- `index.html` — Home overview, interactive role ticker, academic snapshot, and featured projects
- `resume.html` — Printable A4 Resume / Curriculum Vitae with education table and copy-email action
- `biodata.html` — Structured Bio-data with personal particulars table, definition list, and declaration
- `projects.html` — Engineering projects with jQuery category filtering and live keyword search
- `skills.html` — Programming skill meters, web stack tags, and certifications
- `contact.html` — Direct contact channels with copy buttons and jQuery-validated inquiry form

## Deploying to Cloud Hosting

### Option 1: GitHub Pages (Free)
1. Create a new public repository on GitHub named `portfolio`.
2. In `c:\Users\tanis\Downloads\portfolio`, run:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-github-username>/portfolio.git
   git push -u origin main
   ```
3. Open **Settings → Pages** in the repository, set **Source** to **Deploy from a branch** (`main`, `/ (root)`), and save.

### Option 2: Netlify Drop (Fastest, No Git Needed)
1. Visit [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop the `portfolio` folder to publish immediately with an HTTPS URL.
