# 🎓 Greenfield Academy — React School Website

A modern, fully responsive school website built with **React JS**.

---

## 📁 Pages Included

| Page | Route | Description |
|---|---|---|
| Home | `/` | Hero, features, stats, events, CTA |
| About | `/about` | School story, values, teachers |
| Events | `/events` | All school events with categories |
| Admissions | `/admissions` | Application process + form |
| Contact | `/contact` | Contact form + info |

---

## 🚀 HOW TO RUN

### Requirements
- Node.js v16+ installed → https://nodejs.org
- npm (comes with Node)

### Steps

```bash
# 1. Open a terminal in this folder
cd greenfield-academy

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

Your browser will open at **http://localhost:3000** automatically.

---

## 🏗️ Build for Production

```bash
npm run build
```

This creates a `build/` folder you can deploy to any web host (Netlify, Vercel, cPanel, etc.).

---

## 📂 Project Structure

```
src/
├── components/
│   ├── Navbar.js       ← sticky nav with mobile menu
│   └── Footer.js       ← footer with links
├── pages/
│   ├── Home.js         ← landing page
│   ├── About.js        ← about + teachers
│   ├── Events.js       ← events listing
│   ├── Admissions.js   ← application form
│   └── Contact.js      ← contact form
├── index.css           ← all styles (CSS variables + utility classes)
├── index.js            ← app entry point
└── App.js              ← routing setup
```

---

## 🎨 Tech Stack

- **React 18** — UI library
- **React Router v6** — client-side routing
- **Plain CSS** — custom design system with CSS variables
- **Font Awesome** — icons
- **Google Fonts** — Inter + Playfair Display

---

## ✏️ How to Customise

### Change school name
Search and replace `Greenfield Academy` in all files.

### Change colours
Edit the CSS variables at the top of `src/index.css`:
```css
:root {
  --navy: #0f172a;
  --blue: #1d4ed8;
  --gold: #f59e0b;
}
```

### Add/edit teachers
Open `src/pages/About.js` and edit the `teachers` array.

### Add/edit events
Open `src/pages/Events.js` and edit the `events` array.

### Connect a real backend
Replace the `handleSubmit` functions in `Contact.js` and `Admissions.js` with `fetch()` or `axios` calls to your Laravel API.

---

## 🌐 Deploying to Netlify (Free)

1. Run `npm run build`
2. Go to https://netlify.com → drag and drop the `build/` folder
3. Your site is live in seconds!
