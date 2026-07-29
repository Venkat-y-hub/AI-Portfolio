# Production Deployment Guide

This guide details the steps to deploy the AI Portfolio website to production.

---

## 1. Backend Deployment (Render)

The FastAPI backend runs on a Uvicorn server and relies on SQLite for database storage. For production scale, you can deploy it as a Web Service on **Render**.

### Step 1: Connect Repository
- Create a new **Web Service** on Render and link your GitHub repository.

### Step 2: Configure Service Settings
- **Runtime**: `Python`
- **Build Command**: `pip install -r requirements.txt` (or `pip install -r backend/requirements.txt` depending on build context root)
- **Start Command**: `python -m uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- **Root Directory**: `backend` (if building from workspace subfolder)

### Step 3: Add Environment Variables
Add the following variables under the Service Environment tab:
| Key | Value | Description |
| :--- | :--- | :--- |
| `DATABASE_URL` | `sqlite:///./portfolio.db` | Path to SQL database. (Use PostgreSQL connection URI if migrating to external databases) |
| `GITHUB_USERNAME` | `venkat-y` | Target profile username |
| `PORT` | `10000` | Port allocation |

---

## 2. Frontend Deployment (Vercel)

The React single page application built with Vite can be deployed on **Vercel** with zero-config builds.

### Step 1: Import Project
- Create a new project on Vercel and import your repository.

### Step 2: Configure Project Settings
- **Framework Preset**: `Vite`
- **Root Directory**: `frontend`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

### Step 3: Ingress Environment Variables
Provide the API connection endpoint:
- **VITE_API_URL**: `https://<your-render-service-url>.onrender.com/api`

---

## 3. Post-Deployment Checks
1. Visit `https://<your-render-service-url>.onrender.com/docs` to verify Swagger documentation loads correctly.
2. Open the browser inspect tool on the Vercel site to confirm console logs show `useAnalytics` executing successful page trackers without cross-origin CORS errors.
