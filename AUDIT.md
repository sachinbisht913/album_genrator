# Album Studio product audit

## Architecture found

- React 19 + TypeScript + Vite.
- One monolithic `src/App.tsx` owns routing, album state, editor interaction, modals, and most UI components.
- Album, page, asset, template, photo-object, and text-object types are defined in `src/types.ts`.
- Persistence is browser `localStorage` through `src/storage.ts`; there is no backend or database in this repository.
- The canvas is a DOM composition of absolutely positioned photo and text elements, not Fabric or SVG despite Fabric being installed.

## Audit checklist

| Area | Finding | Status |
|---|---|---|
| Photo upload | File picker and panel drop work; the browser-level drop path was missing | Fixed: global image-file drop handling |
| Photo selection | Asset selection and canvas selection are separate but functional | Verified |
| Spread creation/switching | Generation and thumbnail switching work; generation now selects the first generated spread | Verified/fixed previously |
| Layouts | Built-in layouts create real photo objects and preserve existing text | Verified |
| Backgrounds | Current-spread solid background editing works | Verified |
| Text | Preset insertion and inline editing work | Verified |
| Layers | Selection works, but rename/reorder/hide actions are not implemented | Remaining |
| Transform | X/Y/W/H, rotation, opacity, shapes, filters, flip, fit/fill, crop position, and zoom are persisted | Fixed/verified |
| Direct manipulation | Eight resize handles now support move, resize, Shift ratio lock, and Alt center resize | Fixed/verified |
| Album ratio | Album size existed only as data after the earlier upgrade; the canvas now applies persisted width/height ratio | Fixed |
| Album settings UI | No user-facing preset/custom size dialog yet | Remaining |
| Undo/redo | Toolbar and shortcuts work; drag updates no longer create one history entry per pointermove | Fixed/verified |
| Save/restore | Autosave and restore use localStorage; legacy records are normalized on load | Fixed |
| Export | PNG/JPG photo rendering exists; PDF is only a minimal text PDF and does not yet reproduce the full spread | Remaining |
| Performance | Large images are not resized into thumbnails and editor state is monolithic | Remaining |
| Backend | No server, auth, database, roles, or shared review workflow exists | Out of current repository scope |

## Implemented in this pass

- Added global prevention of browser-native file drops and routed dropped images through the existing upload validator.
- Applied the persisted album width/height as the live canvas aspect ratio.
- Kept the existing visual system and state shape intact.
- Verified layout application, text insertion, layer selection, ratio styling, resize handles, and `npm run build`.

## Recommended next slice

The next highest-value product slice is an Album Settings dialog with size presets/custom dimensions, followed by real layer ordering/visibility controls and a proper export renderer that includes text, crop, flip, shape, and background state in PNG/JPG/PDF output.
