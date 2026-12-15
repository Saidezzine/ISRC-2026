# ISRC-2026 – Interdisciplinary Student Research Conference website

```
Angular + TypeScript + Tailwind CSS   (frontend, port 4200)
        │  HTTP / REST
Node.js + Express                     (backend, port 3000)
        │
PostgreSQL                            (optional, for future dynamic content / admin)
```

## Run locally

Two terminals:

```bash
# 1) Backend  -> http://localhost:3000/api
cd backend
npm install
cp .env.example .env     # optional
npm start

# 2) Frontend -> http://localhost:4200
cd frontend
npm install
npm start
```

## API

| Method | Route                  | Description                                   |
|--------|------------------------|-----------------------------------------------|
| GET    | /api/health            | Status + database state                       |
| GET    | /api/conference        | Name, date, venue, EasyChair link, about      |
| GET    | /api/status            | Current phase + next milestone (from dates)   |
| GET    | /api/news              | Announcements                                 |
| GET    | /api/dates             | Important dates                               |
| GET    | /api/call-for-papers   | Submission, format, structure, guidelines     |
| GET    | /api/program           | Programme (published flag + slots)            |
| GET    | /api/organization      | Faculty advisors and organizer teams          |
| GET    | /api/policies          | Review, author response, GenAI, accessibility |
| GET    | /api/contacts          | Contact emails                                |
| POST   | /api/contact           | Contact form (name, email, message)           |

## Updating the site as the conference progresses

All content is in `backend/src/data/conference.js` (restart the backend after editing):

- **EasyChair link:** set `conference.submissionUrl`. Buttons appear on Home and Call for Papers.
- **Venue:** set `conference.venue`.
- **Status banner:** automatic. It is derived from `phases` and `dates` using the Vienna date.
- **News:** add an entry at the top of `news`.
- **Programme:** fill `program.slots` and set `program.published = true`.
- **Team members:** fill the `members` arrays in `organization.teams`.
- **Policies:** edit `policies`; set `status: 'published'` when a policy is final.

## PostgreSQL (optional)

Set `DATABASE_URL` in `backend/.env` and run `psql "$DATABASE_URL" -f backend/db/schema.sql`.
Contact-form messages are then stored in `contact_messages`; without a database
they are only kept in memory.

## Design system

Tokens from the ISRC-2026 design system are in `frontend/src/styles.css`
(`@theme`): Ink `#111111`, Mint `#98E5DF`, Accent `#18EAB1`, Coral `#E77C61`,
Rose `#BB638D`, Violet `#7439AF`, Nunito Sans (H1 44–56/800, H2 28–36/800,
H3 20–24/800, body 17–18/300), 8px spacing, thin neutral borders, white backgrounds.
The logo is `frontend/public/images/isrc-2026-logo.jpg`, extracted from the
design-system PDF (replace with the original file if you have a higher-resolution one).

## Accessibility

Skip link, semantic landmarks, visible focus rings, `aria-current` navigation,
labelled form fields with error messages, reduced-motion support, and status
shown with words (not only colour).

## Deploy for free (static, no backend)

The production build is fully static: `npm run build` first exports the content
from `backend/src/data/conference.js` to `frontend/public/data/*.json`, then builds
Angular. The Express backend is **only used for local development** and is not deployed.

### 1. Put the project on GitHub

Create an empty repository on github.com (no README), then:

```bash
cd isrc-2026
git init
git add .
git commit -m "ISRC-2026 website"
git branch -M main
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```

### 2. Cloudflare (recommended)

The repository contains `wrangler.jsonc`, which tells Cloudflare to serve `frontend/dist/frontend/browser`
as a single-page app. In Cloudflare: **Workers & Pages → Create → Import a repository** and pick your repo, then:

| Field | Value |
|---|---|
| Build command | `cd frontend && npm ci && npm run build` |
| Deploy command | `npx wrangler deploy` |
| Environment variable | `NODE_VERSION` = `22` |

The `name` in `wrangler.jsonc` must match the project name shown in Cloudflare. If you chose another name, change it there.

**Common mistake:** putting the build command into the *Deploy command* field. The build then succeeds but nothing is
uploaded, and the site shows Cloudflare's default "Hello world" page.

If you use the older **Pages** flow instead (Create → Pages → Connect to Git), set the build command above and the
output directory `frontend/dist/frontend/browser`, and leave `wrangler.jsonc` unused.
Netlify reads `netlify.toml` (build settings and the redirect that makes deep links such as `/policies` work).
Do not add a `_redirects` file: Cloudflare rejects `/* /index.html 200` as an infinite loop.

### 3. Updating the site

Edit `backend/src/data/conference.js` (EasyChair link, venue, news, programme, team members),
then `git add . && git commit -m "Update content" && git push`. The site redeploys automatically
within a minute or two. The status banner and the "Next" / "Done" markers update on their own
as dates pass; no redeploy needed.

### Notes

- The contact form on the deployed site opens the visitor's email app, addressed to the advisors.
- Test the production build locally: `cd frontend && npm run build`, then serve
  `frontend/dist/frontend/browser` with any static server.
