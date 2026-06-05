# UMANG Harmony Welfare Society Website

A single-page static React web application for the UMANG Harmony Welfare Society, a nonprofit focused on women's empowerment, financial literacy, and sustainable livelihoods in Satna, Madhya Pradesh.

## Project Overview

This project is a single-directory React SPA. The application is designed to showcase the society's impact, share stories of the women they support, and provide ways for individuals and corporations to get involved, all powered client-side.

### Architecture & Tech Stack

- **Framework:** React 19 (Vite)
- **Routing:** React Router 7
- **Styling:** Vanilla CSS (component-based)
- **API Client:** Centralized in [src/api.js](file:///home/sabari/Documents/peresonnel_projects/umang/UMANG/src/api.js) using resolved promises of local data for fast, robust execution.
- **Production:** The built application is served statically from `dist`.

## Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- npm

### Installation

Install all dependencies from the root directory:

```bash
npm install
```

### Development

Run the frontend in development mode:

```bash
npm run dev
```

- **Frontend:** [http://localhost:3000](http://localhost:3000)

### Production

1. Build the application:
   ```bash
   npm run build
   ```
2. Preview the production build:
   ```bash
   npm run preview
   ```

## Development Conventions

### Content Management

The website's content (text, stats, story metadata) is primarily managed in [src/data/content.js](file:///home/sabari/Documents/peresonnel_projects/umang/UMANG/src/data/content.js). This allows for easy updates without modifying complex frontend components.
- **Images:** Assets should be placed in `public/images/` and referenced via absolute paths (e.g., `/images/my-image.jpg`).

### Frontend Structure

- [src/components/](file:///home/sabari/Documents/peresonnel_projects/umang/UMANG/src/components/): Reusable UI components (Header, Footer, Logo, etc.).
- [src/pages/](file:///home/sabari/Documents/peresonnel_projects/umang/UMANG/src/pages/): Main page components corresponding to routes.
- [src/hooks/](file:///home/sabari/Documents/peresonnel_projects/umang/UMANG/src/hooks/): Custom React hooks.
- [src/api.js](file:///home/sabari/Documents/peresonnel_projects/umang/UMANG/src/api.js): Centralized API service.

### Styling

- Each component or page typically has its own `.css` file in the same directory (e.g., `Home.jsx` and `Home.css`).
- Global styles are located in [src/index.css](file:///home/sabari/Documents/peresonnel_projects/umang/UMANG/src/index.css).

## Key Files

- [package.json](file:///home/sabari/Documents/peresonnel_projects/umang/UMANG/package.json): Defines dependencies and script triggers.
- [src/App.jsx](file:///home/sabari/Documents/peresonnel_projects/umang/UMANG/src/App.jsx): Defines the frontend routing and layout.
- [src/data/content.js](file:///home/sabari/Documents/peresonnel_projects/umang/UMANG/src/data/content.js): The "Source of Truth" for website content.
- [vite.config.js](file:///home/sabari/Documents/peresonnel_projects/umang/UMANG/vite.config.js): Handles build bundling rules.
