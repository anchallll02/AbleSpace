# Pyramid — AbleSpace Task Management System

Full Stack Developer (Fresher) technical assessment submission.

**Live demo:** _add your deployed URL here after deploying (Vercel + Render/Railway)_
**Part 2 submission (Caseload / Take Data walkthrough):** see `/docs/part-2-caseload-walkthrough.md` (or link your video here)

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| Backend | NestJS, TypeScript |
| Database | MongoDB (Mongoose) |
| Auth | JWT — Guest login + simplified Google login |

## Monorepo layout

```
ablespace/
├── backend/     NestJS API (see backend/README.md)
├── frontend/    Next.js app (see frontend/README.md)
└── docs/        Part 2 write-up / screenshots
```

## Running locally

```bash
# 1. Backend
cd backend
npm install
cp .env.example .env        # set MONGO_URI to your local/Atlas MongoDB
npm run start:dev           # http://localhost:4000/api

# 2. Frontend (new terminal)
cd frontend
npm install
cp .env.local.example .env.local   # points at the backend above
npm run dev                 # http://localhost:3000
```

## Features implemented

- **Guest Login** + simplified Google login (JWT-based sessions)
- **Tasks** — create/edit/delete, List view (grouped by status) and Board/Kanban view with drag-and-drop, subtasks, comments, labels, priority, due dates
- **Projects** — create/edit/delete, priority, lead, due date
- **Theme support** — Light/Dark mode + 6 accent color modes (Amber/Blue/Pink/Rose/Emerald/Black), persists across page refresh
- **Responsive layout** across desktop/tablet/mobile
- Clean, validated NestJS REST API with reusable Next.js components

## Design fidelity — intentional deviations

Built from the provided Figma screenshots rather than a live Figma inspect session, so a few things are close approximations rather than exact matches:

1. Icons come from `lucide-react`, not the original Figma icon set (assets weren't exported to me).
2. Using the default system font stack instead of the exact Figma typeface — easy to swap via `next/font`.
3. Kanban drag-and-drop uses native HTML5 DnD rather than a polished animated library.
4. The column-visibility "Fields" control seen in a couple of screens isn't implemented (scoped out).
5. Google login is simplified (no full OAuth consent flow) — see `backend/README.md` for what a production version needs.

## Evaluation criteria checklist

- [x] Design fidelity (see deviations above)
- [x] Theme support with persistence
- [x] Guest login, reusable components, clean NestJS APIs, validation
- [x] Responsive design
- [ ] Part 2 product-understanding write-up — _add after completing_
