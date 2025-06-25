# Hekto E-Commerce Store

A modern, responsive e-commerce storefront built with **Next.js** and **TypeScript**, supporting internationalization (i18n), dynamic filtering, product search, and a customizable design system.

## Live Demo

[View Live Demo](https://poetic-semolina-5309f6.netlify.app/)

---

## Tech Stack

- **Next.js 14** – Server-side rendering & routing
- **React 18** – UI components and hooks
- **TypeScript** – Type-safe development
- **Redux Toolkit** – State management
- **Sass (SCSS)** – Custom styling
- **next-intl** – Internationalization
- **Tailwind CSS** - Utility-first styling
- **Icons** – Custom SVG icons

---

## Project Structure

```
src
├── api # API request logic and helpers
├── app
│ └── locale # App-level configurations and locale settings
├── assets # Static assets (images, fonts, icons, etc.)
├── component # Shared and reusable UI components
│ ├── Header
│ ├── Footer
│ └── ... # Other component folders
├── hooks # Custom React hooks
├── i18n # Internationalization setup (i18next, translations, etc.)
├── lib # Utility functions and libraries
├── store # Redux or other global state management
│ └── slices # Redux slices
├── styles # Global styles, themes, and CSS utilities
└── types # TypeScript type definitions and interfaces
```

## Features

- **Full-text product search**
- **Multi-language support** (e.g., `en`, `pl`, etc.)
- **Shopping cart integration**
- **Category-based filtering**
- **Currency selector (USD, EUR, etc.)**
- **Modular and reusable components**
- **Responsive layout for all devices**

---

## Getting Started

### Prerequisites

- Node.js 18+
- Yarn or npm
- Git

### Install

```bash
git clone https://gitlab.griddynamics.net/ui-internship/warsaw/q1_2025/dmytro-vyntu-internship/-/tree/mvlasov/hekto/main-page?ref_type=heads
cd hekto
npm install
```

### Run in development

`npm run dev`

[http://localhost:3000](http://localhost:3000)

### Author

[Mykhailo Vlasov](https://github.com/vlasovmichael)

### License

This project is private and not intended for public distribution or publishing
