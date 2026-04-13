# JobPortal - Full Stack Job Site

A full-featured job board built with React + TypeScript + Vite (frontend) and Node.js + Express + TypeScript + PostgreSQL (backend).

## Features
- Browse & search job listings with filters (keyword, category, type, location)
- Job detail page with apply form
- Contact Us form
- About page
- Pagination
- Admin-protected API routes (JWT auth)
- Responsive design

## Project Structure
```
our company site/
├── frontend/   # React + TypeScript + Vite
└── backend/    # Node.js + Express + TypeScript + PostgreSQL
```

## Setup

### 1. PostgreSQL
Create a database named `jobsite`:
```sql
CREATE DATABASE jobsite;
```

### 2. Backend
```bash
cd backend
# Edit .env with your DB credentials
npm install
npm run dev
```
Server runs on http://localhost:5000

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs on http://localhost:5173

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /api/jobs | No | List jobs (with filters) |
| GET | /api/jobs/:id | No | Get job by ID |
| GET | /api/jobs/categories | No | Get all categories |
| POST | /api/jobs | Yes | Create job |
| PUT | /api/jobs/:id | Yes | Update job |
| DELETE | /api/jobs/:id | Yes | Delete job |
| POST | /api/applications | No | Submit application |
| GET | /api/applications | Yes | List all applications |
| PATCH | /api/applications/:id/status | Yes | Update application status |
| POST | /api/contact | No | Submit contact message |
| GET | /api/contact | Yes | List contact messages |
| POST | /api/auth/register | No | Register admin |
| POST | /api/auth/login | No | Admin login |
