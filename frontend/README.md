# AbleSpace Frontend (Next.js App Router + Tailwind)

Frontend for the AbleSpace Task Management System assessment ("Pyramid" app, per Figma).

## Setup

```bash
npm install
cp .env.local.example .env.local
# make sure NEXT_PUBLIC_API_URL points at the running backend
npm run dev
```

Runs at `http://localhost:3000`. Requires the backend (`ablespace-backend`) running with MongoDB connected.

## Structure

- `app/login` — Guest / Google login screen
- `app/(app)/tasks` — Tasks: List view (grouped by status, like the Figma) + Board/Kanban view (native HTML5 drag-and-drop to move tasks between columns)
- `app/(app)/projects` — Projects list
- `app/(app)/settings` — Profile / Theme / Color Mode tabs
- `components/TaskDetailPanel.tsx` — slide-over with subtasks table, comments thread, and a Details sidebar (status/priority/due date/labels/reporter)
- `components/ThemeProvider.tsx` — Light/Dark + 6 accent color modes, persisted via `localStorage` (survives refresh) and a no-flash inline script in `app/layout.tsx` so there's no light→dark flicker on load; also synced to the user's backend profile

## Design fidelity notes / intentional deviations

Built directly from the provided screenshots rather than a live Figma inspect panel, so some values are close approximations rather than exact px/hex matches:

1. **Icons** — using `lucide-react` icons rather than the exact Figma icon set, since the original icon assets weren't exported to me.
2. **Fonts** — using the Next.js default system font stack. If the Figma specifies a particular typeface (e.g. Inter), swap it in via `next/font` in `app/layout.tsx`.
3. **Kanban drag-and-drop** — implemented with native HTML5 DnD (no extra dependency) rather than a polished animated drag library. Functionally equivalent, visually simpler.
4. **"Fields" column-visibility control** (seen in a couple of screenshots) — not implemented; the table always shows Priority / Members / Due Date. Noting this as a scoped-out nice-to-have.
5. **Google login** is simplified (email prompt) rather than full Google Identity Services OAuth — see backend README for what a production version needs.
6. **Responsive breakpoints** — layout collapses reasonably on tablet/mobile (sidebar remains visible; board view scrolls horizontally), but wasn't tuned against exact Figma mobile frames since none were provided.

## What I'd polish with more time
- Pixel-check spacing/typography directly against Figma (dev mode) instead of screenshots
- Real drag animations (dnd-kit) for the board view
- Column visibility ("Fields") toggle
- Toast notifications for save/error states instead of silent failures
- Loading skeletons instead of spinners
