# Abhishek Tiwari — Portfolio

Professional dark-themed portfolio built with **Next.js 14 App Router** + TypeScript.

---

## 📁 Where to Place Files in Your Next.js Project

```
your-portfolio/                   ← root of your Next.js project
│
├── app/                          ← App Router directory
│   ├── layout.tsx                ← Root layout (fonts, metadata)
│   ├── page.tsx                  ← Main portfolio page (copy the code here)
│   └── globals.css               ← Global CSS reset
│
├── public/                       ← Static files (images, resume PDF)
│   ├── resume.pdf                ← ✅ PUT YOUR RESUME PDF HERE
│   └── profile.jpg               ← (optional) your photo
│
├── package.json
├── next.config.js
└── tsconfig.json
```

---

## 🚀 Quick Start

```bash
# 1. Create a new Next.js project (skip if you already have one)
npx create-next-app@latest my-portfolio --typescript --app --no-tailwind

# 2. Go into the folder
cd my-portfolio

# 3. Copy the files from this package into your project
# Replace app/page.tsx, app/layout.tsx, app/globals.css

# 4. Place your resume PDF in public/
#    → public/resume.pdf

# 5. Run the dev server
npm run dev
# Open http://localhost:3000
```

---

## 📄 How to Add a Resume Download Button

In `page.tsx`, in the Contact section, add:

```tsx
<a href="/resume.pdf" download="Abhishek_Tiwari_Resume.pdf" className="btn-outline">
  ⬇ Download Resume
</a>
```

Because the file is at `public/resume.pdf`, Next.js serves it automatically at `/resume.pdf`.

---

## 🌐 Deploy to Vercel (Free)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy (from your project root)
vercel

# Your portfolio is live at: https://your-name.vercel.app
```

---

## 🎨 Color Palette Used

| Name       | Value      | Used For            |
|------------|------------|---------------------|
| Background | `#060b14`  | Page background     |
| Primary    | `#3b82f6`  | Accents, CTA buttons|
| Secondary  | `#6366f1`  | Tags, highlights    |
| Success    | `#10b981`  | Certifications      |
| Text Muted | `#64748b`  | Body text           |
| Card BG    | `rgba(255,255,255,0.03)` | Cards |

---

## ✏️ Customize

- Edit `page.tsx` to update your data (skills, projects, internships)
- Change fonts by editing the Google Fonts link in `layout.tsx`
- Add your photo: `<img src="/profile.jpg" />` in the Hero section