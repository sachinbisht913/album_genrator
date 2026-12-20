# Album Studio performance and verification checklist

## Implemented

- Bulk import is processed sequentially and yields to the browser between files.
- Original image data and generated thumbnails are kept separate; the asset panel renders thumbnails instead of full-size originals.
- Asset thumbnails use lazy loading.
- Only the active spread is rendered on the editing canvas.
- Generation excludes excluded photos and uses deterministic ordering/layout selection.
- Import cancellation, validation failures, and duplicate skips are reported.
- Export object URLs are revoked after download.
- Album and template data remain local-first with no API keys or paid service dependency.

## Verified by build

- TypeScript compilation and Vite production build: `npm run build`
- Layout engine integration and generated template type safety.
- Album dimension, template, artwork, and story-group data remain serializable.

## Browser regression checklist

- Create album, change dimensions, save, reload.
- Import 200+ JPEG/PNG/WebP files, including a folder and drag/drop batch.
- Verify progress, cancellation, failed-file reporting, duplicate skipping, thumbnails, sorting, favorites, and exclude/include.
- Generate story-ordered spreads and regenerate one spread.
- Generate alternative style previews and apply a selected style.
- Apply imported artwork, draw frames, replace frame photos, crop, drag, resize, lock, undo, and redo.
- Switch spreads, save/reload, and export PNG/JPG/PDF at the configured dimensions.

## Known product boundary

High-resolution originals are retained for export, which necessarily uses more local storage than thumbnails alone. A future IndexedDB/blob store would be the next step for very large libraries; localStorage remains the current persistence layer for compatibility with the existing project.
