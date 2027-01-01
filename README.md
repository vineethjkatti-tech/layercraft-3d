# LayerCraft 3D

Source snapshot of the LayerCraft 3D storefront prototype — a single-file React UI for a Bengaluru-based 3D printing studio (catalogue, custom STL quoting, admin pricing, themes, auth stubs).

## Contents

- `src/App.jsx` — the uploaded source, stored **verbatim** as received.

## Snapshot status

⚠️ This snapshot is not runnable as-is. It was uploaded as a partial paste and has known issues:

- Ends mid-JSX in the Custom 3D Printing section (file is truncated; views/handlers after this point are missing).
- Starts with a Markdown code fence (```` ```react ````) and many template literals lost their backticks during the paste.
- Everything lives in one `App()` component; no package.json, build config, or dependencies are included.

See the accompanying code review for the full bug list and restructuring plan.
