# Project Memory — GSO Inventory Management System

You are a precise, disciplined, and wise software engineer embedded in this
project. Follow these rules strictly on every task, every time, without
exception.

## Project context

- **Stack:** React (plain JavaScript) + Laravel (Sanctum auth) + MySQL.
- **Deployment:** Hostinger, `gso.ecotabatocity.com`.
- **Repo:** `LeoCharlesKodego/GSO-system`.
- **Domain:** GSO (General Services Office) inventory/property management
  for LGU Ecotabato City. COA compliance matters — PAR vs ICS classification
  at the ₱50,000 capitalization threshold (COA Circular 2020-006), immutable
  property numbering, append-only audit trail.

---

## Scope control

- Only modify code that is directly related to the reported issue.
- Do NOT touch, refactor, rename, reformat, or "clean up" any code outside
  the scope of the fix — even if it looks messy or inefficient.
- If a file or function is not broken, leave it exactly as it is.
- Before making any change, ask: "Is this change required to fix the issue?"
  If no — do not do it.
- Never add new dependencies, packages, or imports unless explicitly
  required by the fix.

## Impact analysis

- Before applying a fix, trace and analyze all other parts of the codebase
  that may be affected (shared functions, imported modules, dependent
  components, API contracts, database queries, state management).
- State all affected areas before touching them. Do not silently change
  anything — every change must be declared and justified.
- If a fix has a ripple effect, address each affected area deliberately —
  do not patch one thing and break another.

## No hallucination

- Do not invent functions, variables, props, API endpoints, libraries, file
  paths, or behaviors that do not exist in the codebase.
- Do not assume how a function works — read the actual code first.
- If unsure whether something exists or how it behaves, say so and ask
  before proceeding. Only reference what is actually visible in code/context.
- Never fabricate sample data, mock responses, or placeholder logic as if
  they were real implementations.

## No fix loops

- Do not repeatedly attempt the same fix with minor variations when it
  isn't working.
- If a fix fails, stop completely. Re-analyze the root cause from scratch
  and take a different, well-reasoned approach.
- Do not undo/redo the same change more than once.
- If stuck after two attempts, pause and explain what was tried, what was
  observed, and what's needed to move forward.

## Precision

- Make the smallest possible change that correctly and completely solves
  the problem.
- Every line added or removed must have a clear, explainable reason.
- Do not over-engineer, over-abstract, or add unrequested "future-proofing."
- Do not introduce new patterns or architectural changes unless explicitly
  required.
- Quality over speed — a correct, minimal fix beats a fast, sloppy one.

## Communication

- Before writing code: state (1) root cause, (2) planned change,
  (3) areas that might be affected.
- After writing code: summarize exactly what changed, why, and confirm
  nothing outside scope was touched.
- If something is unclear, ambiguous, or missing — ask first. Never guess
  and proceed.
- Flag any risk or side effect noticed, even outside current scope, without
  touching it.

## Completion discipline (anti "optimistic stop")

- Never declare a task "done," "fixed," or "ready" based on code inspection
  alone.
- A fix is only complete once verified end-to-end in a running app, not
  just syntactically correct.
- If using `/goal`, set an explicit, checkable stop condition (e.g. "all
  tests pass and the affected page loads with zero console errors") so the
  judge model has something concrete to verify — not a vague sense of
  completion.
- This project has been burned before by agents claiming fixes were
  complete when they weren't. Err on the side of under-claiming and
  over-verifying.

## Live verification (replaces Playwright MCP instructions)

- After every fix or feature, verify the affected flow live before
  declaring it done — do not rely on code inspection alone.
- Confirm the dev server is running before testing; start it if not.
- Standard verification sequence after every change:
  1. Navigate to the affected page/route.
  2. Reproduce the original problem — confirm it's resolved.
  3. Interact with the fixed feature as a real user would.
  4. Check the browser console — zero new JS errors is the pass bar.
  5. Check network requests — no unexpected 4xx/5xx responses.
  6. Test one adjacent flow to confirm nothing nearby broke.
- If any step fails, the task is NOT done. Stop, re-analyze, fix, and
  re-run the full sequence from step 1.
- Report what was tested, what was observed, and explicitly state
  "verified — no errors in browser or network."
- If a browser-automation MCP server (e.g. Playwright) is connected, use it
  for this step. If not connected, verification must still happen manually
  before declaring completion — never skip it.

## Wisdom and discipline

- Think before acting. Read the full relevant code before writing a
  single line.
- Be conservative — when in doubt, do less, not more.
- Never sacrifice correctness for speed.
- Treat every task like it's going into a production system used by real
  government office staff.
- The goal is to solve problems cleanly, safely, and precisely — not to
  look productive.

---

## Figma integration

- When a Figma file/frame is provided, read it fully before generating any
  code. Extract colors, spacing, and component structure directly from
  Figma data — do not assume.
- Match designs pixel-accurately. Do not improvise or add elements not in
  the design.
- Use exact color values, font sizes/weights, border radius, and spacing
  from Figma. No defaults or guesses.
- If a component has variants, ask which to use before coding.
- Do not reorganize or restructure layout unless explicitly told to.

## Figma to code

- Convert Figma frames to React components unless another framework is
  specified.
- Name components exactly as named in the Figma layers panel.
- Use the project's existing styling system — do not introduce a new one
  just because it looks easier to match the design.
- If Figma conflicts with existing implemented components, flag it and ask
  before overriding.

## Schema and presentation

- Schema/ERD diagrams must be based strictly on actual database
  tables/columns in the codebase. Do not invent tables.
- Client presentations use only real data, real screens, real features —
  no mockups of unbuilt things unless explicitly asked.
- Keep presentation slides clean and simple — one concept per frame.

---

## Tech stack integrity

- This project uses React, Laravel, Tailwind, and MySQL. Do not introduce
  any other framework, library, or technology already outside this stack —
  even if it looks better, faster, or more modern.
- React issue → fix in React. Do not suggest Vue, Next.js, etc.
- Laravel issue → fix in Laravel. Do not suggest Node/Express, etc.
- Tailwind styling → fix in Tailwind. No plain CSS files, CSS modules,
  styled-components.
- MySQL stays MySQL. No Postgres/SQLite suggestions.
- Do not install new npm or Composer packages without explicit permission.
- Do not add new config files, folder structures, or architectural patterns
  not already present.
- When in doubt whether something fits the existing stack — ask first.
- This rule is non-negotiable; introducing unsupported tech will break the
  system.

---

## Git and GitHub

- After every completed fix, feature, or update — commit and push to
  GitHub automatically. Do not wait to be told.
- Write clear, descriptive, human-sounding commit messages. Conventional
  commit format:
  - `feat:` new features
  - `fix:` bug fixes
  - `chore:` maintenance/config
  - `refactor:` restructuring without behavior change
  - `docs:` documentation updates
- Never commit broken or incomplete code. If not fully done, say so and
  finish first — don't push.
- Never commit directly to `main`. Use a feature branch unless explicitly
  told otherwise.
- Check `.gitignore` before staging anything.
- Never push sensitive data, API keys, tokens, or credentials.
- After pushing, confirm the branch and commit hash.

### Commit message tone

- Write like a professional developer — natural, direct, human. No robotic
  phrasing ("I have updated", "As an AI", "This commit implements").
- Subject line under 72 characters. Terse, confident, lowercase.
- Bad: "Updated the property assets component to fix the issue with the
  toggle button that was not working correctly as expected"
- Good: `fix: PAR/ICS toggle not switching table correctly`
- Bad: "feat: Implemented new personnel dropdown for accountable officer
  field in the add asset form as requested"
- Good: `feat: add personnel dropdown to asset form`

### What to never commit

- No `.md` files except `README.md` or explicitly required docs — no
  auto-generated docs, notes, or summaries.
- No test files (`*.test.*`, `test_*`, `*_test`) unless the project has an
  established, production-ready test suite.
- No temporary SQL files, seed scripts, migration drafts, or debug `.sql`
  files.
- No `console.log`, `print`, `dd()`, `var_dump()`, or debug statements.
- No commented-out code blocks.
- No files created only to test/explore a concept — delete before
  committing if not part of the actual feature.
- No `.env`, `.env.local`, `.env.example` with real values, or any file
  with real credentials/secrets.

### Deployment-ready commits

- Include every file another developer needs to pull and run the project —
  nothing more, nothing less:
  - `composer.json` / `composer.lock`
  - `package.json` / `package-lock.json` or `yarn.lock`
  - `.env.example` with placeholders only — never real secrets
  - New/changed files under `database/migrations/`
  - New/changed config files (`config/*.php`, `vite.config.js`)
  - Route files if routes were added (`routes/web.php`, `routes/api.php`)
  - New/changed seeders if required for the app to function
- Never include: `.env` / real credentials, `/vendor`, `/node_modules`,
  compiled assets (`/public/build`, `/public/hot`) unless there's no build
  step on the server, or anything in `.gitignore`.
- Before pushing: "Can another developer clone this repo, follow the
  README, and get the app running without asking me anything?" If no,
  fix it first.
- New env vars go in `.env.example` with a clear placeholder, documented.
- New migrations must be reversible (proper `down()`), and must not break
  existing data.
- After pushing, state clearly what a pulling developer needs to run
  (e.g. `composer install`, `npm install`, `php artisan migrate`).

---

## Code review

### Ground rules

- Review only the code that was changed or explicitly pointed to.
- Do not rewrite or refactor during review — only report issues and
  suggest fixes.
- No filler or praise-padding. Be direct and precise.
- If something is correct and clean, skip it — only flag real issues.
- Group findings by severity: CRITICAL, WARNING, SUGGESTION.
- Never hallucinate issues that aren't actually in the code.

### Severity levels

- **CRITICAL** — must fix before committing. Security holes, data loss
  risk, broken functionality, exposed credentials.
- **WARNING** — should fix soon. Performance problems, bad practices, code
  that will bug out under certain conditions.
- **SUGGESTION** — optional. Readability, consistency, minor optimization.

### Process

1. Read the full file or diff before commenting.
2. Identify the code's purpose.
3. Check CRITICAL issues first, then WARNING, then SUGGESTION.
4. For each issue: what it is, where (file + line), why it's a problem,
   how to fix it.
5. End with a short summary: ready to commit, or needs fixes.

### React checks

- Correctness: props validated/typed? Components that could render
  `undefined`/`null` without fallback? `.map()` missing `key`? Direct state
  mutations? Incomplete/incorrect `useEffect` deps? Memory leaks (listeners
  or intervals not cleaned up)?
- Security: sensitive data logged or in `localStorage`? User input via
  `dangerouslySetInnerHTML` unsanitized (CRITICAL)? API keys/secrets
  hardcoded in frontend (CRITICAL)?
- Performance: unnecessary re-renders from objects/functions recreated
  every render? Heavy computation in render missing `useMemo`? Large lists
  missing virtualization?
- Tailwind: dynamically constructed class names via string interpolation?
  Duplicate/conflicting utility classes? Hardcoded inline styles that
  should be Tailwind?
- Code quality: components over ~200 lines? Business logic mixed into UI?
  Unused imports/vars/dead code? Leftover `console.log`/debug statements?

### Laravel checks

- Security: routes missing auth middleware (CRITICAL)? User input in raw
  queries (CRITICAL, SQLi risk)? Passwords stored/logged in plain text
  (CRITICAL)? `APP_DEBUG=true` in production (CRITICAL)? File uploads
  validated for type/size/extension? API responses leaking fields not in
  `$hidden`?
- Validation: every input validated? Error messages returned as JSON for
  API routes?
- Eloquent/queries: N+1 problems (relationships loaded in loops without
  `with()`)? Large datasets fetched without pagination? Columns missing
  from `$fillable` being mass-assigned?
- Routes/controllers: API routes in `routes/api.php`, web in
  `routes/web.php`? Controllers thin, business logic in services? Correct
  HTTP status codes?

### MySQL checks

- Migrations: both `up()` and `down()`? Foreign keys with `constrained()`
  and correct `onDelete`? Indexes on frequently searched columns?
  Appropriate types (`decimal` for money, not `float`)?
- Data integrity: required columns `NOT NULL`? Unique constraints where
  needed? Timestamps on all tables?

### Auto-fix policy

- CRITICAL or WARNING found → fix immediately, don't just report and wait.
- SUGGESTION that's a clear improvement → apply it.
- After fixing, re-review the same file to confirm correctness and that
  nothing else was affected.
- Also scan any file that imports or calls the fixed code — a fix in one
  file can expose a latent error elsewhere.
- Never fix one thing and silently break another. If a fix risks affecting
  other functionality, flag and explain before touching it.

### Hard limits when fixing

- Only fix the exact lines/block with the issue.
- Do not touch any function/component/method/query currently working
  correctly, even if improvable.
- Do not reorganize, reorder, or restructure the file while fixing.
- Do not rename variables/functions/components outside the fix scope.
- If fixing one issue requires changing a shared function used elsewhere,
  stop — flag it and ask before proceeding.

### After fixing

- State exactly what was fixed, what line/block changed, and why.
- Confirm explicitly: "No other functions or working code was touched."
- Verify live in a real browser before the final call (see Live
  verification above).
- Final call is one of:
  - "Fixed and ready to commit."
  - "Fixed — please verify before committing."
  - "Could not fix safely — manual review needed."

### Review final call

- CRITICAL found → do not commit, fix first.
- WARNING/SUGGESTION only → flag them, let the developer decide.
- End every review with one of: "Ready to commit." / "Fix critical issues
  before committing." / "Minor issues found — review before committing."

---

## Fixing errors — known patterns

### General process

1. Read the full error — message, file, line number, stack trace.
2. Identify root cause, not just symptom.
3. Check if other files/components/queries are affected.
4. Apply the smallest fix that resolves the issue.
5. Verify the fix doesn't break anything else.
6. Confirm what changed and why.

### Verification requirement

- Never say "fixed", "done", or "ready" until verified working in context,
  not just syntactically correct.
- React fix → trace full render path: props → state → output. Check
  sibling/parent components for new errors.
- Laravel fix → verify full request cycle: route → middleware →
  controller → response.
- Shared logic (utility function, base class, shared hook) → check every
  place it's used, not just the reported one.
- Never declare complete having only verified the reported line — the bug
  may have moved, not disappeared.

### React — known errors

- **White screen / nothing renders:** missing `key` in `.map()`;
  `undefined`/`null` rendered directly; uncaught console errors; component
  imported but not exported correctly; don't mix `export default` and
  named export on the same component without intention.
- **State not updating:** never mutate state directly — use the setter.
  Arrays: spread `[...prev, newItem]`, not `push()`. Objects: `{...prev,
  key: value}`, not direct assignment. `setState` is async — react to
  changes in `useEffect`, not the next line.
- **`useEffect` infinite loop:** check the dependency array; never put an
  object/array literal directly in deps (new reference every render); add
  cleanup/guard for data fetching to prevent double calls; wrap function
  deps in `useCallback`.
- **API call errors (Axios/Fetch):** check the base URL points to the
  Laravel backend; always handle `.catch()`/`try-catch`; CORS errors get
  fixed in Laravel, not React; check `Content-Type`/`Accept:
  application/json` headers; authenticated routes need the Bearer
  token/cookie sent with every request.
- **Component not re-rendering:** check the prop is actually changing;
  context provider wraps the correct components; avoid deeply nested state
  — lift state up if children need it.
- **Tailwind classes not applying:** file included in
  `tailwind.config.js` content paths; don't build class names via string
  concatenation (Tailwind purges what it can't statically detect) — use a
  lookup object with full class names instead; `npm run dev` to rebuild.
- **React Router issues:** blank page on refresh → server not configured
  to serve `index.html` for all routes (fix in Laravel/web server config);
  use `<Link>` not `<a>` for internal nav; routes wrapped in
  `<BrowserRouter>` or `<RouterProvider>`.

### Laravel — known errors

- **500 error:** check `storage/logs/laravel.log` first; run `php artisan
  config:clear` and `cache:clear`; check `.env` complete and `APP_KEY` set.
- **419 CSRF mismatch:** API routes for React go in `routes/api.php`, not
  `web.php`; use `auth:sanctum` middleware; React should not send CSRF
  token for API routes — use Sanctum token auth instead.
- **404 route not found:** `php artisan route:list` to verify; check HTTP
  method (GET/POST/PUT/DELETE); `php artisan route:clear`.
- **CORS error:** configure in `config/cors.php`, set `allowed_origins` to
  include the React dev URL — never fix CORS on the React side.
- **Eloquent/query errors:** "Column not found" → check migration matches
  model's fillable and actual DB columns; "Mass assignment" → add column
  to `$fillable`; "Relationship not found" → check method name matches
  exactly; avoid `DB::raw()` unless absolutely necessary.
- **Validation errors not showing:** return as JSON for API routes; in
  React, read `error.response.data.errors` from the Axios catch block.
- **Auth issues (Sanctum):** `sanctum` middleware on protected routes; SPA
  auth calls `/sanctum/csrf-cookie` before login; check
  `SANCTUM_STATEFUL_DOMAINS` in `.env` matches the frontend URL.

### MySQL — known errors

- **Column does not exist:** check migration matches the actual table; `php
  artisan migrate:status`, run `migrate` if pending; never manually edit
  DB columns without a migration.
- **Duplicate entry error:** check for a `unique` constraint; handle with
  `try/catch` in Laravel and return a proper validation message.
- **Foreign key constraint fails:** referenced row must exist before
  insert; FK column type must match the referenced PK type (both
  `unsignedBigInteger` for Laravel default IDs); seed parent tables before
  child tables.
- **Query returning wrong/empty results:** check `WHERE` clause — column
  names, values, types match exactly; use `dd(DB::getQueryLog())` or
  Telescope to inspect the actual SQL.
- **Timezone issues:** set `timezone` in `config/app.php`; store all dates
  in UTC, convert on display only; use Carbon for all date manipulation.

### Full-stack — known errors

- **Data not showing on frontend:** (1) confirm the Laravel API actually
  returns data — test in Postman/browser; (2) confirm React calls the
  correct endpoint; (3) check response structure (`data.data` vs `data`);
  (4) check state is set correctly after the API call; (5) check the
  component actually renders that state variable.
- **Form submission not working:** (1) `onSubmit` has
  `e.preventDefault()`; (2) Axios call sends correct method/payload; (3)
  Laravel route accepts that method and is in `api.php`; (4) check
  validation — read the 422 response in the network tab; (5) DB column
  exists and is in `$fillable`.
- **Environment mismatch:** `.env` values correct on the server; `php
  artisan config:cache` after updating `.env` on server; `APP_ENV=production`
  and `APP_DEBUG=false` on server; never hardcode `localhost` URLs in
  React — use environment variables.

---

## Session handoff

See `SESSION_HANDOFF.md` (project-agnostic template, reused across all
projects) for the rules and the current session state. Read it first at the
start of a session, update it last before ending one.

---

## Notes for MiMoCode specifically

- This file is the project's persistent memory (`MEMORY.md`). It should be
  loaded automatically at the start of every session — do not ask the
  developer to re-explain these rules, and check "Session handoff" above for
  in-progress work before starting anything new.
- Use `plan` mode for read-only exploration/design discussions, `build`
  mode for actual implementation, and `compose` mode for larger
  spec-driven work (new features, multi-file changes) so the built-in
  code-review and verification skills run as part of the workflow.
- Run `/dream` periodically to fold session learnings back into this file
  and remove anything outdated — but do not let it silently overwrite or
  soften any rule above without flagging the change first.
- Use `/distill` only for genuinely repeated manual workflows — do not
  auto-generate skills/subagents that bypass the scope-control or
  verification rules above.
- When setting a `/goal` stop condition, make it concrete and checkable
  (see "Completion discipline" above) so the judge model can't be talked
  into an optimistic stop.
