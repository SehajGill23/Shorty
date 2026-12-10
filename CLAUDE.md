# CLAUDE.md

Guidance for Claude Code (and humans) working in this repo. See `README.md` for setup and the full route table.

## Project

**Shorty**: a URL shortener. Express 5 + TypeScript (ESM), MongoDB via Mongoose, server-rendered EJS views, JWT auth in an httpOnly `token` cookie, bcrypt passwords, `express-rate-limit`.

## Commands

```bash
npm run dev            # tsx watch src/index.ts, port 8001
npm run build          # tsc -> dist/
npm start              # node dist/index.js
npx tsc --noEmit -p .  # type-check; run this before every commit
```

There is no test suite yet (`npm test` is a placeholder). Say so when reporting changes rather than implying they were tested.

Requires MongoDB at `mongodb://127.0.0.1:27017/short-url` and `JWT_SECRET` in `.env` (gitignored; never commit it).

## Layout

```text
src/
├── index.ts        app setup, middleware order, router mounting
├── connection.ts   Mongo connection
├── routes/         thin routers: map paths to controllers + middleware
├── controllers/    request handlers (all logic lives here)
├── middlewares/    auth.ts (checkForAuthentication, restrictTo), rateLimiter.ts
├── models/         url.ts, user.ts (each exports `model`)
├── service/        auth.ts (JWT sign/verify), password.ts (bcrypt)
├── types/          express.d.ts adds req.user
└── views/          EJS pages: home, admin, login, signup
```

## Conventions and gotchas

- **ESM imports need the `.js` extension**, even for `.ts` files: `import { model } from "../models/url.js"`.
- **`verbatimModuleSyntax` is on**: import types with `import type { ... }`.
- Both models export `model`; alias one when you need both: `import { model as urlModel } from "../models/url.js"`.
- **The URL field is spelled `redirectUlr`** (sic) in the schema, controllers and views. Don't "fix" it in one place. Renaming it means changing all of those at once plus a data migration for existing documents.
- Routers use `Router({ mergeParams: true })`. `/:shortId` is mounted last in `index.ts` so it doesn't capture other routes. Keep it last.
- Roles are `"NORMAL"` and `"ADMIN"`. Guard routes with `restrictTo([...])`. `req.user` is loaded from the DB on each request, so trust its `role`, not the JWT payload.
- Click counts come from `visitHistory.length`. Don't write derived values on GET requests.

## Security rules

These came out of a security review (PRs #1–#3). Don't regress them:

- **Never pass request input straight into a Mongo filter.** Check that it's a string first (`typeof x === "string"`), otherwise `{ "$ne": "" }` becomes a query operator.
- **Scope data to its owner.** Queries for a user's links include `createdBy: req.user._id`. Only admins see everything.
- **Validate URLs** with `new URL()` and allow only `http:` and `https:`.
- **Rate-limit routes that check credentials**: `authLimiter` sits on `POST /user/login` and `POST /user/signup`, not on the GET pages.
- **Use `<%= %>` in EJS**, never `<%- %>`, for anything user-supplied.
- Keep error messages generic on auth failures ("Invalid Username or Password!") so they don't reveal which emails exist.
- Never log secrets, tokens, password hashes or whole user documents.

## Known open issues

- `checkForAuthentication` runs globally and redirects whenever there's no token, including on `/login`, `/signup` and `POST /user/*`. Logged-out users get stuck in a redirect loop, and short links only work when logged in. It should only attach `req.user` and call `next()`, leaving redirects to `restrictTo`.
- In that middleware, the `catch` block calls `res.end(err)` and then `next()`, so the response is sent twice.
- Cookie `secure: false` is hard-coded. It should depend on `NODE_ENV`.
- Signup doesn't validate input or handle duplicate emails.
- `shortIdController.ts` logs each whole link document with `console.log`.

## Git

- Branch off `main` (`fix/...`, `feat/...`, `docs/...`) and open a PR. Don't push to `main` directly.
- Run `npx tsc --noEmit -p .` before committing.
