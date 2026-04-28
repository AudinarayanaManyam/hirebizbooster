# hire bigbooster Consultancy Website

A professional consultancy website built with **React**, **TypeScript**, and **Tailwind CSS**.

## Tech Stack
- React 18 + TypeScript
- Tailwind CSS v3
- React Router v6
- Lucide React icons
- Vite build tool

## Pages
- `/` — Home (Hero, Services, Stats, Testimonials, CTA)
- `/about` — About Us (Story, Mission, Team)
- `/services` — Services (6 detailed services)
- `/industries` — Industries (8 sectors)
- `/contact` — Contact (Form + Info)

## Getting Started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # Production build → dist/
npm run preview    # Preview production build
```

## Project Structure
```
src/
├── components/
│   ├── Navbar.tsx
│   └── Footer.tsx
├── pages/
│   ├── Home.tsx
│   ├── About.tsx
│   ├── Services.tsx
│   ├── Industries.tsx
│   └── Contact.tsx
├── App.tsx
├── main.tsx
└── index.css
```

## Customization
- **Colors**: Edit `tailwind.config.js` primary palette
- **Content**: Update text in each page file
- **Contact Info**: Edit `Footer.tsx` and `Contact.tsx`
- **Google Maps**: Replace placeholder in `Contact.tsx` with iframe embed
