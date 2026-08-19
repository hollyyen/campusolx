# CampusOLX — P2P Campus Marketplace

A full-stack peer-to-peer marketplace for a college campus: full-text search, category/price filtering,
Google OAuth login restricted to your campus email domain, listings, and an automated transaction history.

**Stack**
- Frontend: React + Vite + Tailwind CSS, deployed on **Vercel**
- Backend: Node.js + Express + Passport (Google OAuth2) + JWT, deployed on **Render**
- Database: **MongoDB Atlas** (text index + compound indexes for search/filter performance)

```
campusolx/
├── server/     # Express API
├── client/     # React app
├── render.yaml # Render blueprint for the API
└── README.md
```

---

## 1. Prerequisites

- Node.js 18+ and npm
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) account
- A [Google Cloud](https://console.cloud.google.com/) account (for OAuth credentials)
- A [Render](https://render.com) account (backend hosting, free tier)
- A [Vercel](https://vercel.com) account (frontend hosting, free tier)
- Git + a GitHub repo to push this code to (both Render and Vercel deploy from Git)

---

## 2. Set up MongoDB Atlas

1. Create a free cluster (M0) at Atlas.
2. **Database Access** → add a database user with a username/password (not your Atlas login).
3. **Network Access** → add IP `0.0.0.0/0` (allow from anywhere) so Render can connect.
4. **Database** → Connect → "Drivers" → copy the connection string, it looks like:
   `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority`
5. Append a database name before the `?`, e.g. `.../campusolx?retryWrites=true...` — this becomes your `MONGO_URI`.

You don't need to manually create indexes — Mongoose creates the text index and compound indexes
defined in `server/src/models/Item.js` automatically on first run.

---

## 3. Set up Google OAuth 2.0

1. Go to [Google Cloud Console](https://console.cloud.google.com/) → create a new project (e.g. "CampusOLX").
2. **APIs & Services → OAuth consent screen** → choose "External", fill in app name, support email. Add your own email as a test user if the app is in Testing mode.
3. **APIs & Services → Credentials → Create Credentials → OAuth client ID**:
   - Application type: **Web application**
   - Authorized JavaScript origins: `https://your-frontend.vercel.app` (add after you know your Vercel URL; `http://localhost:5173` for local dev)
   - Authorized redirect URIs: `https://your-backend.onrender.com/api/auth/google/callback` (and `http://localhost:5000/api/auth/google/callback` for local dev)
4. Copy the generated **Client ID** and **Client Secret** — you'll paste these into Render's env vars.

This is what powers the "eliminate unauthorized/spam signups" feature: `server/src/config/passport.js`
checks the signed-in Google account's email domain against `ALLOWED_EMAIL_DOMAINS` (e.g. `college.edu`)
and rejects anything outside it.

---

## 4. Run locally first (recommended before deploying)

**Backend**
```bash
cd server
cp .env.example .env
# fill in MONGO_URI, JWT_SECRET, GOOGLE_CLIENT_ID/SECRET, GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback,
# ALLOWED_EMAIL_DOMAINS, CLIENT_URL=http://localhost:5173
npm install
npm run dev
```

**Frontend** (new terminal)
```bash
cd client
cp .env.example .env
# VITE_API_URL=http://localhost:5000/api
npm install
npm run dev
```

Visit `http://localhost:5173`, sign in with Google, and confirm you can list an item, search/filter, and
request a purchase.

---

## 5. Push to GitHub

```bash
cd campusolx
git init
git add .
git commit -m "CampusOLX initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/campusolx.git
git push -u origin main
```

---

## 6. Deploy the backend on Render

1. Render dashboard → **New → Web Service** → connect your GitHub repo.
2. Settings:
   - **Root Directory**: `server`
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free
3. Add environment variables (Render → your service → **Environment**):
   - `NODE_ENV=production`
   - `MONGO_URI` = your Atlas connection string
   - `JWT_SECRET` = any long random string
   - `JWT_EXPIRES_IN=7d`
   - `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` = from step 3
   - `GOOGLE_CALLBACK_URL=https://<your-render-service>.onrender.com/api/auth/google/callback`
   - `ALLOWED_EMAIL_DOMAINS=college.edu`
   - `CLIENT_URL=https://<your-vercel-app>.vercel.app` (you can update this after step 7)
4. Deploy. Once live, note your backend URL, e.g. `https://campusolx-api.onrender.com`.
5. Go back to Google Cloud Console and add `https://campusolx-api.onrender.com/api/auth/google/callback`
   as an authorized redirect URI (if you hadn't already).

> Free Render web services spin down after inactivity and take ~30–50s to wake on the first request —
> normal for the free tier, no action needed.

---

## 7. Deploy the frontend on Vercel

1. Vercel dashboard → **Add New → Project** → import the same GitHub repo.
2. Settings:
   - **Root Directory**: `client`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Environment variable:
   - `VITE_API_URL=https://<your-render-service>.onrender.com/api`
4. Deploy. Note your frontend URL, e.g. `https://campusolx.vercel.app`.
5. Go back to **Render** and update `CLIENT_URL` to this exact Vercel URL, then redeploy the backend
   (needed for CORS + the OAuth redirect-back to work).
6. Go back to **Google Cloud Console** → your OAuth client → add
   `https://campusolx.vercel.app` to Authorized JavaScript origins.

---

## 8. Final checklist

- [ ] Atlas cluster running, IP access open, `MONGO_URI` set on Render
- [ ] Google OAuth client has both origins/redirect URIs (Render callback + Vercel origin)
- [ ] Render `CLIENT_URL` matches your live Vercel URL exactly (https, no trailing slash)
- [ ] Vercel `VITE_API_URL` matches your live Render URL + `/api`
- [ ] Sign in with a `@college.edu`-style email works; a non-matching domain is rejected
- [ ] Create a listing, search for it, filter by category/price, request to buy, confirm/complete as seller

---

## Notes on scaling this toward the resume bullets

- **Full-text search + filtering**: `Item` has a weighted MongoDB text index (title weighted higher than
  description) plus compound indexes on `{category, status}`, `price`, and `createdAt` — the same class of
  indexing/aggregation-pipeline work referenced in "cutting search and catalog query latency by 60%."
- **Automated transaction history**: every purchase request creates a `Transaction` document tied to
  buyer/seller/item, queryable instantly via `GET /api/transactions`.
- **Authorization checks**: the Google OAuth strategy enforces campus email domains server-side before a
  user record is even created, blocking spam/unauthorized signups at the source.
- Nice add-ons if you want to extend it further: image upload via Cloudinary/S3 instead of URL fields,
  in-app chat between buyer/seller, admin dashboard for flagged listings, email notifications on purchase
  requests.
