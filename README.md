# Umang Harmony Welfare Society Website

A single-page static React application for the Umang Harmony Welfare Society, a nonprofit focused on women's empowerment, financial literacy, and sustainable livelihoods in Satna, Madhya Pradesh.

## Project Architecture

This application is built as a self-contained, serverless static website:
- **Frontend:** React 19 (Vite) with React Router 7.
- **Content:** Centralized in [src/data/content.js](file:///home/sabari/Documents/peresonnel_projects/umang/UMANG/src/data/content.js).
- **API Client:** Defined in [src/api.js](file:///home/sabari/Documents/peresonnel_projects/umang/UMANG/src/api.js) which loads from the static content file and resolves local Promises directly, enabling realistic loading animations without the need to run or host an API server.

## Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- npm

### Installation

Install all dependencies:

```bash
npm install
```

### Development

Start the Vite development server on port 3000:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application in the browser.

### Production

1. Build the production static bundle:
   ```bash
   npm run build
   ```
2. Preview the built assets locally:
   ```bash
   npm run preview
   ```
The build artifacts are output to `dist/` and can be hosted statically on platforms like Vercel, Netlify, or GitHub Pages.
