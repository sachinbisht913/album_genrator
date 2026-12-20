# Album Studio

Album Studio is a local-first album production workspace for wedding and portrait photographers. It turns a folder of client photos into editable, reusable spreads instead of making the photographer manually lay out every page from scratch.

## Why this project

The strongest project idea was a visual album workflow because it solves a concrete studio problem, has a clear user journey, and creates meaningful product logic beyond CRUD:

- import and search a photo library
- track used and unused assets
- generate multiple spreads from a selected template
- keep the generated pages editable
- apply reusable layouts and save custom templates
- edit object position, size, shape, rotation, opacity, filters, and text
- undo and redo changes
- export a spread as PNG, JPG, or PDF
- autosave the working album locally

The product is intentionally simpler for the photographer than a general-purpose design tool while still demonstrating useful state management, relational thinking, validation, and workflow rules.

## Stack

- React 19 + TypeScript
- Vite
- React Router
- Zustand-ready architecture with local storage persistence
- Lucide React icons
- CSS design system with responsive editor layout

## Run locally

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
npm run preview
```

## Static deployment

This repository is currently a frontend-only, local-first application. It can
be deployed to Vercel, Netlify, or another static host. `vercel.json` enables
SPA fallback routing for editor URLs such as `/editor/wedding-rahul-priya`.

```bash
npm install
npm run build
npx vercel --prod
```

No backend environment variables are required at this stage. Album projects,
templates, and uploaded image data are stored in each tester's browser
`localStorage`; they are not shared between users and are not server-backed.
Large libraries may exceed browser storage limits. Persistent multi-user
storage requires a future API plus object storage integration.

## Demo flow

1. Open the landing page and choose **Open Album Studio**.
2. Use **Photos** to search, multi-select, delete, or upload JPG/PNG/WEBP files.
3. Use **Generate** to create spreads from all photos or selected photos.
4. Select an object on the canvas to edit its transform and photo/text properties.
5. Use **Layouts**, **Text**, **Background**, **Layers**, and **Templates** to refine the spread.
6. Save a custom layout from the Templates panel or export the current spread.

## Product rules implemented

- A generated album includes every selected photo exactly once.
- A project cannot delete its final spread.
- Unsupported uploads and files over 4 MB are rejected with a useful message.
- Locked photo objects cannot be dragged.
- Destructive object and asset operations are explicit and report their result.
- Every mutation is undoable; redo is cleared after a new mutation.
- The album and custom templates autosave to browser storage.

## Suggested production evolution

The current build is a complete runnable local-first product experience. A production SaaS version can move the existing domain model into an API without changing the editor contract:

- `users`, `albums`, `album_assets`, `album_pages`, `page_objects`, `templates`, and `activity_logs`
- JWT access tokens with refresh-token rotation
- object storage for uploaded assets and generated exports
- server-side generation jobs with idempotency keys
- role permissions for photographer, editor, client reviewer, and admin
- review links with page comments and approval status
- MySQL indexes on album ownership, asset search, and page ordering

The frontend state shape in `src/types.ts` is already organized around those entities, so the local storage adapter in `src/storage.ts` can be replaced with API calls as the backend is introduced.
