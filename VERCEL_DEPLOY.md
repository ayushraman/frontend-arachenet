# Vercel Deployment Guide

## 1) Import project
- Open Vercel and import this folder as a new project.
- Root directory: `.` (this folder itself).

## 2) Build settings
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

## 3) Environment variable
Set:
- `VITE_BACKEND_URL` = your backend API base URL

Example:
- `https://your-backend.example.com`

## 4) Deploy
- Click Deploy.
- After deploy, open the project URL.

## 5) Verify
- Check browser network calls target your `VITE_BACKEND_URL` value.
- Confirm API endpoints return data:
  - `/api/status`
  - `/api/threats`

## Notes
- Vercel hosts only this frontend bundle.
- Your backend (FastAPI + SQLite + LLM) must run separately.
