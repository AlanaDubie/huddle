# Huddle

Huddle is a React and Vite app for finding collaborators through events. Tailwind CSS v4 is integrated through the Vite plugin, with shared Huddle colors and typography defined in `src/index.css`.

## Component structure

- `src/components/auth/` contains sign-in, sign-up, and Google mark components.
- `src/components/workspace/` contains the signed-in event workspace, project and people cards, dialogs, and workspace-specific responsive styles.
- `src/components/shared/` contains reusable brand components.
- `src/utils/` contains the Supabase client.

The CrewCue HTML mockups in the project root are standalone design prototypes and are not bundled into the React app.

## Run locally

1. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` to `.env`.
2. Install dependencies with `npm install`.
3. Start the app with `npm run dev`.

Supabase authentication is connected. Event and project data in the signed-in workspace is still sample preview data.
