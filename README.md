# Umang Harmony Welfare Society Website

React frontend + Node.js (Express) API for the Umang Harmony Welfare Society nonprofit site.

## Stack

- **Client:** React 19, Vite, React Router
- **Server:** Node.js, Express

## Setup

```bash
npm run install:all
```

## Development

Run both API and frontend (API on port 5000, UI on port 3000):

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run build
npm start
```

The server serves the built React app from `client/dist`.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, impact stats |
| `/about` | About — financial literacy focus |
| `/impact-stories` | Impact story cards |
| `/highlights` | Blog-style highlights list |
| `/get-involved` | Volunteer, CSR, donation cards + partner form |

Content is managed in `server/src/data/content.js` and exposed via REST under `/api/*`.
