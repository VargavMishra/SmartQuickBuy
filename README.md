# SmartQuickBuy

Full-stack Quick Commerce Aggregator (mocked providers).

Backend: Node + Express + MongoDB (caching)
Frontend: React (Vite) + Tailwind CSS

Run locally

1) Backend

Install and run:

```bash
cd backend
npm install
cp .env.example .env
# edit .env if needed (MONGO_URI)
npm run dev
```

2) Frontend

```bash
cd frontend
npm install
npm run dev
```

Notes
- Backend runs on port 4000 by default. Frontend expects backend at `http://localhost:4000`.
- Providers are mocked in `backend/src/services/providers` and can be replaced by real adapters.
- Caching uses MongoDB with a 5-minute TTL (`SearchCache` collection).

Deployment
- Frontend (Vercel): build with `npm run build` and deploy the `dist` folder.
- Backend (Render): deploy the `backend` folder, set `PORT` and `MONGO_URI` in Render environment.
