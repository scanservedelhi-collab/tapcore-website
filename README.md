# Tapcore Website

Official website for **Tapcore Media Pvt. Ltd.**  
A high-performance, animation-driven brand website built with modern frontend tooling.

---

## 🚀 Tech Stack

- React + TypeScript  
- Vite  
- GSAP + ScrollTrigger (advanced scroll animations)  
- Tailwind CSS  
- Lucide Icons  
- Vercel (deployment & hosting)  
- GitHub (version control)

---

## ✨ Features

- Cinematic hero section with scroll-driven animations  
- GSAP-powered text, card, and section transitions  
- Responsive, performance-optimized layout  
- Modular section-based architecture  
- Production-ready TypeScript setup  
- Auto-deployment via GitHub → Vercel  

---

## 📁 Project Structure

```
src/
│
├── sections/
│   ├── HeroSection.tsx
│   ├── ManifestoSection.tsx
│   ├── ServicesSection.tsx
│   └── ...
│
├── components/
├── styles/
├── assets/
├── App.tsx
└── main.tsx
```

---

## 🛠️ Getting Started (Local Development)

### 1. Clone the repository
```bash
git clone https://github.com/scanservedelhi-collab/tapcore-website.git
cd tapcore-website
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```

Open in browser:
http://localhost:5173

---

## 🏗️ Build for Production

```bash
npm run build
```

The production build output is generated in:
dist/

---

## 🌍 Deployment

This project is deployed using **Vercel**.

Deployment flow:
GitHub (main branch) → Vercel Build → Live Production Site

Every push to the `main` branch triggers an automatic redeploy.

---

## 🌐 Custom Domain

The domain is managed via **Wix**, with DNS pointing to **Vercel**.

---

## ⚠️ Notes & Best Practices

- Do NOT commit `.env` files  
- Do NOT push `node_modules`  
- Test GSAP animations thoroughly before deployment  
- Use `git pull --rebase` to sync with the remote repository  
- Avoid force-pushing to `main`

---

## 📌 Planned Enhancements

- Contact form using Vercel Serverless Functions  
- Optional CMS integration  
- Performance and Lighthouse optimizations  
- SEO & OpenGraph metadata  
- Reduced-motion accessibility support  

---

## 👤 Maintained By

**Sunny Singh**  
Tapcore Media Pvt. Ltd.

---

## 📄 License

This project is proprietary and intended for internal use by Tapcore Media Pvt. Ltd.
