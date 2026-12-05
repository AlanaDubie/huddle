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
2. Apply `supabase/schema.sql` to the Supabase project in SQL Editor to create the Huddle tables and row access rules.
3. Install dependencies with `npm install`.
4. Start the app with `npm run dev`.

Supabase authentication is connected. Projects, profiles, event membership and status, join requests, and invite drafts are saved to Supabase after the schema is applied. Event listings and starter participants are currently sample content.
