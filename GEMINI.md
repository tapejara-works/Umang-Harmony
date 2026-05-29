# UMANG Harmony Welfare Society Website

A full-stack web application for the UMANG Harmony Welfare Society, a nonprofit focused on women's empowerment, financial literacy, and sustainable livelihoods in Satna, Madhya Pradesh.

## Project Overview

This project is a monorepo containing both the frontend (React) and the backend (Node.js/Express). The application is designed to showcase the society's impact, share stories of the women they support, and provide ways for individuals and corporations to get involved.

### Architecture & Tech Stack

- **Frontend:**
  - **Framework:** React 19 (Vite)
  - **Routing:** React Router 7
  - **Styling:** Vanilla CSS (component-based)
  - **API Client:** Centralized in `client/src/api.js` using native `fetch`.
- **Backend:**
  - **Framework:** Node.js with Express.
  - **Data:** Static content managed in `server/src/data/content.js`.
  - **API:** Simple REST endpoints serving JSON data.
  - **Production:** The Express server serves the built React application from `client/dist`.

## Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- npm

### Installation

Install all dependencies for both client and server from the root directory:

```bash
npm run install:all
```

### Development

Run the frontend and backend concurrently:

```bash
npm run dev
```

- **Frontend:** [http://localhost:3000](http://localhost:3000)
- **Backend API:** [http://localhost:5000](http://localhost:5000)

### Production

1. Build the frontend:
   ```bash
   npm run build
   ```
2. Start the server:
   ```bash
   npm start
   ```
The server will be available at [http://localhost:5000](http://localhost:5000) (or the `PORT` specified in your environment).

## Development Conventions

### Content Management

The website's content (text, stats, story metadata) is primarily managed in `server/src/data/content.js`. This allows for easy updates without modifying complex frontend components.
- **Images:** Assets should be placed in `client/public/images/` and referenced via absolute paths (e.g., `/images/my-image.jpg`).

### Frontend Structure

- `client/src/components/`: Reusable UI components (Header, Footer, Logo, etc.).
- `client/src/pages/`: Main page components corresponding to routes.
- `client/src/hooks/`: Custom React hooks (e.g., `useFetch.js`).
- `client/src/api.js`: Centralized API service for interacting with the backend.

### Backend Structure

- `server/src/index.js`: Main entry point, API route definitions, and static file serving logic.
- `server/src/data/`: Static data files.

### Styling

- Each component or page typically has its own `.css` file in the same directory (e.g., `Home.jsx` and `Home.css`).
- Global styles are located in `client/src/index.css`.

## Key Files

- `package.json` (Root): Orchestrates the monorepo tasks.
- `client/src/App.jsx`: Defines the frontend routing and layout.
- `server/src/data/content.js`: The "Source of Truth" for website content.
- `server/src/index.js`: Defines the API surface and production serving logic.
