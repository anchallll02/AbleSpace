# AbleSpace Backend (NestJS + MongoDB)

REST API for the AbleSpace Task Management System.

## Tech
- NestJS 10, TypeScript
- MongoDB via Mongoose
- JWT auth (guest login + simplified Google login)
- class-validator for request validation

## Setup

```bash
npm install
cp .env.example .env
# edit .env -> set MONGO_URI (local mongod or MongoDB Atlas connection string)
npm run start:dev
```

API base URL: `http://localhost:4000/api`

## Auth

- `POST /api/auth/guest` — creates a guest user, returns `{ accessToken, user }`. No body required. This powers the "Continue as Guest" button.
- `POST /api/auth/google` — body `{ email, fullName }`. **Note:** this is simplified — it trusts the email you send it. For a real production build, verify the Google ID token server-side (e.g. with `google-auth-library`) before calling this. I left it simplified here since the assignment's main focus is the task-management flow, not OAuth plumbing — happy to walk through how to harden it.
- All other routes require `Authorization: Bearer <accessToken>`.

## Endpoints

| Method | Route | Description |
|---|---|---|
| GET/PATCH | `/api/users/me` | Get / update current user profile (name, username, title, theme, colorMode) |
| GET | `/api/projects` | List projects |
| POST | `/api/projects` | Create project |
| GET/PATCH/DELETE | `/api/projects/:id` | Read / update / delete project |
| GET | `/api/tasks?project=&status=&priority=&search=` | List tasks (filterable) |
| POST | `/api/tasks` | Create task |
| GET/PATCH/DELETE | `/api/tasks/:id` | Read / update / delete task |
| POST | `/api/tasks/:id/comments` | Add a comment to a task |

## Data model notes

- `Task.status` = `backlog | todo | doing | on_hold | completed` — matches the Kanban columns in the Figma (To Do / Doing / Completed / On Hold).
- `Task.priority` = `no_priority | urgent | high | medium | low` — matches the priority dropdown in the design.
- Subtasks and comments are embedded documents on `Task` (not separate collections) since they're always accessed together with the parent task — avoids extra round trips for the task detail panel.
- `User.theme` / `User.colorMode` persist the theme picker (Light/Dark + Amber/Blue/Pink/Rose/Emerald/Black) so it survives refresh, per the assignment's "theme should persist" requirement.

## What I'd add with more time
- Google ID token server-side verification
- Rate limiting / helmet
- Pagination on `/tasks` and `/projects`
- Role-based access if workspaces have multiple members with permissions
