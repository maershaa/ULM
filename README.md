# Yuzhlitografmetall (ULM) — Corporate Website

🇬🇧 English · [🇷🇺 Русский](./README.ru.md)

B2B corporate website of **LLC "Yuzhlitografmetall" (ULM)**, a metal packaging
manufacturer. The site presents the company and its products and collects
inquiries from corporate customers.

<p align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Styled Components](https://img.shields.io/badge/Styled--Components-6-DB7093?logo=styled-components&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router-v6-CA4245?logo=react-router&logoColor=white)
![i18next](https://img.shields.io/badge/i18next-UA%20%2F%20EN-26A69A?logo=i18next&logoColor=white)
![Formik](https://img.shields.io/badge/Formik-2-2563EB)
![Yup](https://img.shields.io/badge/Yup-1-4B5563)
![EmailJS](https://img.shields.io/badge/EmailJS-no%20backend-FF7F00)
![ESLint](https://img.shields.io/badge/ESLint-10-4B32C3?logo=eslint&logoColor=white)
![Prettier](https://img.shields.io/badge/Prettier-3-F7B93E?logo=prettier&logoColor=black)

</p>

<p align="center">
  <a href="https://maershaa.github.io/ULM/"><b>🚀 Live Demo</b></a>
</p>

**Target audience:** canned-food producers, food-industry companies, corporate
and wholesale buyers.

**Goals:** company presentation, product showcase, lead collection through a
contact form, building customer trust, bilingual interface (UA/EN).

## Design

**Industrial Modern** — contemporary industrial minimalism. Visual associations:
metal, reliability, manufacturing, precision, European B2B.

- Fonts: **Lora**, **Manrope** (Google Fonts)
- Icons: `react-icons`
- Approach: mobile-first

Breakpoints (px):

```js
mobile: 375;
mobileLg: 450;
tablet: 625;
tabletLg: 768;
desktop: 1000;
desktopLg: 1280;
wide: 1800;
```

## Tech Stack

**Frontend**

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) — build tool and dev server
- [React Router v6](https://reactrouter.com/) — routing
- [Styled Components](https://styled-components.com/) — styling (a separate
  `.styled.ts` file per component)
- [i18next](https://www.i18next.com/) / react-i18next — internationalization
  (UA/EN), translations in `public/locales`
- [Formik](https://formik.org/) + [Yup](https://github.com/jquense/yup) — forms
  and validation
- [React Toastify](https://fkhadra.github.io/react-toastify/) — notifications
- [React Responsive](https://github.com/yocontra/react-responsive) — responsive
  logic
- [EmailJS](https://www.emailjs.com/) — sends contact-form emails straight from
  the browser, no custom backend required

**Code quality**

- ESLint + Prettier
- Husky + lint-staged — pre-commit checks

**Code principles**

- Function components and hooks, lazy-loaded pages
- `@` alias for imports
- One component, one responsibility
- Components exported through `index.ts`
- Accessibility: `aria-label`, semantic HTML, keyboard navigation

## Project Structure

```
src/
├── api/                   # External services
├── assets/                # Images, global styles
├── components/
│   ├── common/            # Composite blocks (form, header, footer)
│   ├── layout/            # SharedLayout
│   └── ui/                # Atomic UI components
├── constants/             # Project constants
├── context/               # React Context (theme)
├── features/              # Feature blocks per section
│   ├── contacts/
│   ├── home/
│   └── products/
├── hooks/                 # Custom hooks
├── pages/                 # Pages (routes)
├── types/                 # Shared TypeScript types
├── App.tsx
├── i18n.ts
└── main.tsx
```

## Pages

| Page              | Route             | Content                                                                          |
| ----------------- | ----------------- | -------------------------------------------------------------------------------- |
| HomePage          | `/`               | Hero, About Us, Products preview, Features (card modal on screens ≥ 768 px), CTA |
| ProductsPage      | `/products`       | Product catalog                                                                  |
| ContactsPage      | `/contacts`       | Contact details, feedback form, map                                              |
| PrivacyPolicyPage | `/privacy-policy` | Privacy policy (text from `legal.json`)                                          |
| ErrorPage         | `*`               | 404 page                                                                         |

## Features

- Multilingual UI (UA/EN) via i18next; the chosen language is stored in
  `localStorage`, Ukrainian is the fallback
- Light/dark theme — `ThemeContext`/`ThemeProvider`, `data-theme` attribute on
  `<html>`, choice saved in `localStorage`; dark theme is the default
- Contact form with Yup validation, honeypot spam protection, and email delivery
  via EmailJS directly from the browser (no backend)
- Fully responsive, mobile-first layout
- Lazy-loaded routes
- Privacy policy page

## Getting Started

**Requirements:** Node.js 20.19+ (developed on Node 24) and npm.

### Install

```bash
npm install
```

### Environment variables

Copy `.env.example` to `.env` and fill in real values:

```bash
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
```

Keys are available in your [emailjs.com](https://www.emailjs.com/) dashboard →
Email Services / Email Templates / Account → General.

⚠️ `VITE_*` values are embedded into the bundle at `npm run build` time. Make
sure `.env` contains the production keys before building for production. These
values end up in public JavaScript, so restrict the EmailJS public key by
allowed domains in the EmailJS dashboard.

### Scripts

```bash
npm run dev       # development server
npm run build     # production build → dist/
npm run preview   # preview the production build locally
npm run lint      # lint
npm run format    # format ./src with Prettier
```

## Deployment

The site builds to static files (`dist/`) and works on any hosting without
Node.js, including regular cPanel shared hosting.

**Current:** auto-deploy to GitHub Pages from the `main` branch (the app is
served from the `/ULM/` sub-path, set by `base` in `vite.config.ts`).

**Planned:** migration to the custom domain `ulm.com.ua` (cPanel / ProHosting).
When serving from the domain root, set `base: '/'` in `vite.config.ts` and add
an SPA fallback rule (`.htaccess`) so direct links such as `/products` work.

The corporate mailbox (`info@ulm.com.ua`) runs on cPanel and is connected to
EmailJS as an SMTP service to receive form submissions.

## Legal

The privacy policy text lives in the translation files (`legal.json`, UA/EN) and
is rendered at `/privacy-policy`. Re-check it whenever the stack changes or a
new third-party service is added (currently: EmailJS for form delivery;
`localStorage` for language and theme).
