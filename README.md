# Inventory Management System

A fully functional, frontend-only inventory management system built with React and Vite. All data persists in localStorage — no backend required.

![Inventory Management](https://img.shields.io/badge/React-18-61dafb?logo=react)
![Vite](https://img.shields.io/badge/Vite-7-646cff?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)

## Features

- **Landing Page** — Hero section with animated feature cards, Get Started CTA
- **Dashboard** — Summary cards (total products, stock, low stock count) + Recharts (bar & pie)
- **Product CRUD** — Add, edit, delete products with validation
- **Search & Filter** — By name, category, supplier
- **Sorting** — By price and quantity (asc/desc)
- **Pagination** — 10 items per page
- **Low Stock Alerts** — Highlight when quantity < 5
- **Dark/Light Mode** — Theme toggle with localStorage persistence
- **Toast Notifications** — Success and error feedback via react-hot-toast
- **Responsive** — Works on mobile, tablet, and desktop

## Tech Stack

- **React 18** + **Vite 7**
- **React Router** — routing
- **Tailwind CSS** — styling
- **Recharts** — bar and pie charts
- **Lucide React** — icons
- **react-hot-toast** — notifications

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Header.jsx
│   ├── Layout.jsx
│   ├── Pagination.jsx
│   ├── ProductForm.jsx
│   ├── ProductTable.jsx
│   └── Sidebar.jsx
├── context/         # React Context (Theme, Products)
│   ├── ProductContext.jsx
│   └── ThemeContext.jsx
├── hooks/           # Custom hooks
│   ├── useFilteredProducts.js
│   └── usePagination.js
├── pages/           # Page components
│   ├── Dashboard.jsx
│   ├── Landing.jsx
│   └── Products.jsx
├── utils/           # Helpers
│   ├── constants.js
│   ├── storage.js
│   └── validators.js
├── App.jsx
├── main.jsx
└── index.css
```

## Getting Started

### Prerequisites

- Node.js 18+

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Getting Started

Click **Get Started** on the landing page to go directly to the Dashboard. No login or signup required.

## Product Fields

| Field    | Type   | Required |
|----------|--------|----------|
| Name     | string | Yes      |
| Category | select | Yes      |
| Price    | number | Yes      |
| Quantity | number | Yes      |
| Supplier | string | Yes      |
| Date Added | date | Auto     |

## Storage Keys (localStorage)

- `inventory_products` — product data
- `inventory_theme` — dark/light preference

## License

MIT
