# Accessibility Analyzer

Full-stack web accessibility scanner. Paste a URL, it loads the page in headless Chrome (Puppeteer), runs axe-core, scores the result 0-100, and stores it per user so you can track trends over time.

## Stack
- **Frontend:** React (Create React App), Recharts
- **Backend:** Node.js, Express
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT + bcrypt
- **Scanning:** Puppeteer + @axe-core/puppeteer

## Features (done so far)
- Phase 1: scan a URL, see violations grouped by severity, score, saved scans
- Phase 2: register / login / logout, protected API routes, scans belong to a user
- Phase 3: score trend chart per URL across repeated scans

## Run locally

You need Node.js and MongoDB running locally (or a MongoDB Atlas URI).

### Backend
```bash
cd backend
npm install
copy .env.example .env      # Windows  (use cp on Mac/Linux)
# edit .env and set a real JWT_SECRET
node server.js
```

Generate a secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Frontend (second terminal)
```bash
cd frontend
npm install
copy .env.example .env
npm start
```
Open http://localhost:3000

## API

| Method | Route | Auth | Purpose |
|---|---|---|---|
| POST | /api/auth/register | no | create account, returns token |
| POST | /api/auth/login | no | returns token |
| POST | /api/scans | yes | run a scan for `{ url }` |
| GET | /api/scans | yes | list my scans |
| GET | /api/scans/history?url=... | yes | score history for one URL |
| GET | /api/scans/:id | yes | one full scan |

Note: `/history` is declared before `/:id` in the routes file on purpose (Express matches in order).

## Roadmap
- Deploy live (frontend on Vercel/Netlify, backend on Render/Railway, MongoDB Atlas)
- Move scanning to a background job queue (BullMQ + Redis)
- Screenshot storage (S3 / Cloudflare R2)
- More APIs / integrations
- Refresh tokens + httpOnly cookies instead of localStorage
- Rate limiting, URL validation, tests, CI

## Known limitations
- Token stored in localStorage (XSS risk) - fine for learning, improve before production
- Scans run synchronously inside the request
- Deploying Puppeteer needs a host that can run Chromium (Docker is the usual answer)
