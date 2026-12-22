# PaperTrail

Exam practice for Cambridge-style AS & A Level students, marked point by point.
Next.js, TypeScript, Tailwind CSS and Supabase, with Claude or OpenRouter for the AI.

## Start it on your computer

You need Node.js 20.9 or newer. In a terminal, inside this folder:

```powershell
npm install
npm run dev
```

Open http://localhost:3000. It runs with no keys at all: notes, practice, multiple choice
and marking your own answers all work. Keys switch on the rest.

## Add your keys

Open `.env`, paste each value after its `=`, save, and restart the app.
`npm run check:env` tells you what is switched on without showing any key.

| Key | Switches on | Where to get it |
|---|---|---|
| `ANTHROPIC_API_KEY` *or* `OPENROUTER_API_KEY` | AI marking, tutor, new questions | platform.claude.com or openrouter.ai/keys |
| `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | accounts, saved progress, mark reports, shared rate limits | Supabase > Project Settings > API |

If both AI keys are set, Claude is used.

### Supabase, once

1. Use a new project, or the one from the earlier PaperTrail app: the tables have different names, so both can share it.
2. Open the SQL editor, paste in `supabase/schema.sql`, and run it.
3. Under Authentication > URL Configuration, set the Site URL and add these redirect URLs:
   `http://localhost:3000/auth/callback**` and `https://YOUR-DOMAIN/auth/callback**`.
4. Before going live, set up your own email sender under Authentication > Emails (SMTP).
   Supabase's built-in sender is only meant for testing.
5. For Google sign-in, turn on the Google provider in Supabase, then set `GOOGLE_SIGN_IN=true`.

`/api/health` shows whether the AI and database are connected.

## Put it online

**Vercel:** import the project, add the same values as environment variables, deploy.

**Your own server:** `npm ci && npm run build && npm start`, behind Nginx. The rate limits
rely on the visitor's address, so Nginx must set it:

```nginx
proxy_set_header Host $host;
proxy_set_header X-Real-IP $remote_addr;
proxy_set_header X-Forwarded-Proto $scheme;
proxy_buffering off;            # lets tutor replies stream
client_max_body_size 5m;        # room for photos
```

Set `SITE_URL` and `CONTACT_EMAIL` **before** you build. Set a spending limit with your AI
provider too; `AI_DAILY_LIMIT` caps how many AI requests the whole site makes in a day.

Before launch, try real handwritten photos against marks you trust, and have someone who
knows the law where you operate read the privacy and terms pages.

## Where things are

| Path | What |
|---|---|
| `lib/content/` | notes, questions and mark schemes. Add a topic here |
| `lib/marker.ts`, `lib/rules.ts` | the marking prompt, and the rules that check the AI |
| `lib/generator.ts`, `app/api/tutor/` | new questions, and the tutor |
| `lib/rate-limit.ts` | daily limits per student |
| `app/globals.css` | colours, type and spacing, light and dark |
| `supabase/schema.sql` | database tables and security rules |

`npm test` checks the marking rules, every question's marks, and that every formula typesets.
Run it after editing content. `npm run typecheck` checks the code.
