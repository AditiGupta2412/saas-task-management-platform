# Deployment Guide

This guide will help you deploy your SaaS Task Management Platform. We will use **Render** for the backend and **Vercel** for the frontend.

## Prerequisites
- A [GitHub](https://github.com/) account.
- A [Render](https://render.com/) account (for Backend).
- A [Vercel](https://vercel.com/) account (for Frontend).
- A [MongoDB Atlas](https://www.mongodb.com/atlas/database) account.

---

## 1. Push Code to GitHub
Ensure your latest code is pushed to your GitHub repository.
- Your project should have a `frontend` folder and a `backend` folder in the root.
- Ensure `.env` files are **NOT** pushed (your `.gitignore` already handles this).

---

## 2. Deploy Backend (Render)
1. Log in to **Render Dashboard**.
2. Click **New +** -> **Web Service**.
3. Connect your GitHub repository.
4. Configure the settings:
   - **Name**: `saas-task-backend` (or similar)
   - **Root Directory**: `backend` (Important: do not leave this blank!)
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Scroll down to **Environment Variables** and add:
   - `MONGO_URI`: `your_mongodb_connection_string_from_atlas`
   - `JWT_SECRET`: `your_secure_random_secret_string`
   - `NODE_ENV`: `production`
   - `PORT`: (Optional, Render sets this automatically)
6. Click **Create Web Service**.
7. Wait for the deployment to finish. Copy the **Service URL** (e.g., `https://saas-backend.onrender.com`). You will need this for the frontend.

---

## 3. Deploy Frontend (Vercel)
1. Log in to **Vercel Dashboard**.
2. Click **Add New ...** -> **Project**.
3. Import your GitHub repository.
4. Configure the settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: Click "Edit" and select `frontend`.
5. Open **Environment Variables** and add:
   - **Key**: `VITE_API_URL`
   - **Value**: `https://your-backend-url.onrender.com/api` 
     - **CRITICAL**: Paste the Render URL from Step 2 and append `/api` at the end. Use `https`.
6. Click **Deploy**.

---

## 4. Final Verification
1. Open your new Vercel App URL.
2. Try to Register/Login.
3. If it works, you are live!

### Troubleshooting
- **CORS Errors**: If you see CORS errors in the browser console, ensure your backend allows the Vercel domain. Your current code uses `cors()` which is open by default, so it should work immediately.
- **404 on Refresh**: Your `frontend/vercel.json` already handles routing, so page refreshes should work fine.
