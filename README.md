# WojciechBajer.com Source Code

This is the source code for the personal website located at [www.wojciechbajer.com](https://wojciechbajer.com).

## Description

This repository contains the code for my personal website, which serves as my online portfolio and blog.

## Stack and quick start

Next.js 16 serves the website, Payload 3 admin panel and CMS REST API from one
Node.js 26 container. PostgreSQL 17 runs alongside it in the same Docker Compose
project. Public pages use the `(frontend)` route group. The `(payload)` group
has its own root layout and styles.

Use Node.js 26 and the pnpm version from `package.json`:

```bash
pnpm install --frozen-lockfile
pnpm cms:setup
docker compose up --build -d --wait
```

`cms:setup` creates a gitignored `.env` with random secrets and owner-only
permissions. It never overwrites an existing file. If `.env` already exists,
compare its keys with `.env.example`. Docker also accepts these values from the
process environment. The image itself contains no `.env` or runtime secrets.

Choose the intended Docker context before starting the stack. On a Mac with
Docker Desktop, use `docker --context desktop-linux compose ...` if the active
context points to a remote server. Set `WEB_PORT=3100` before the Compose command
if port 3000 is already occupied.

- Website: `http://localhost:3000/`
- CMS: `http://localhost:3000/admin/`
- Published notes: `http://localhost:3000/notes/`
- CMS REST API: `/api/cms/` (the contact API remains at `/api/contact/`)

On first launch, visit `/admin/` and create the first administrator account.
There are no default admin credentials. Later accounts can only be created by
an authenticated administrator. All CMS accounts have editorial/admin access;
separate editor roles are not configured.

The stack binds to `127.0.0.1` by default. Complete the first-account setup
before exposing it publicly. For deployment, configure your HTTPS reverse proxy
and set `PAYLOAD_PUBLIC_SERVER_URL` to the site's public origin. The application
HTTP port stays on loopback; `WEB_BIND_ADDRESS` no longer changes that binding.
A proxy on another host must use the [backend mTLS overlay](docs/backend-tls.md).
Provision its certificates before applying the forwarding configuration.
PostgreSQL is not published on the host in the main Compose file.

For QNAP deployment from a Mac, keep
`COMPOSE_FILE=docker-compose.yml:docker-compose.tls.yml` in the existing gitignored
`.env` so future Compose updates include the TLS sidecar. Set
`BACKEND_TLS_CONFIG_DIR` and `BACKEND_TLS_CERT_DIR` to absolute paths on QNAP,
copy the configuration and certificates there, and use
`docker --context qnap compose ...`. Remote bind mounts refer to QNAP files, not Mac files. The
[backend TLS guide](docs/backend-tls.md) records the deployment paths, required
settings, proxy reload steps, and certificate renewal deadline.

## Publishing notes

1. Open **Posts → Create New** in the CMS.
2. Enter a title, excerpt and rich text content. The URL slug is generated from
   the title on creation; it can also be supplied manually. Once created, title
   changes preserve the slug. Changing the slug changes the public URL.
3. Optionally upload a cover image or insert images into the content. The media
   library accepts JPEG, PNG, WebP, AVIF and GIF files up to 10 MiB and requires
   alternative text. Uploaded media files have public URLs.
4. Use **Save Draft** while writing, then **Publish**. The first publication sets
   the date automatically. The date is for display and ordering, not scheduling.
5. The note appears immediately in `/notes/`, at `/notes/<slug>/`, and in the
   sitemap. No image rebuild or container restart is needed. Saving a draft
   revision keeps the previous published version online. **Unpublish** removes
   the public article and its sitemap entry.

Posts retain up to 50 versions. Anonymous readers only see published content,
including through the REST API. The website always queries the published
version, even when the visitor is signed in to the CMS. The notes list is
paginated, with 12 entries per page. Questions below the list link to services.

The homepage and profile show the published subset of the three featured
slugs in `src/lib/selected_notes.ts` in editorial order. The multimedia service
links to the published Jellyfin article. Its URL remains in the archive.
To preview all six new English articles in a disposable local CMS, use the
same local admin variables as the CMS tests, set `CMS_TEST_ALLOW_WRITES=1`
and run `pnpm exec tsx scripts/seed-local-notes.ts`. This creates local
publications only, skips existing slugs and never runs as part of deployment.
Review article text and publish separately in Payload for other environments.

To restore just the archived Jellyfin article on the same disposable local
stack, run `pnpm exec tsx scripts/seed-local-notes.ts --jellyfin-only`.
This reads the published article from the public website without authentication.
It preserves the original slug, rich text and publication date. Local credentials
are used only on loopback. Existing posts and drafts are left untouched.
The article stays in Notes and on the multimedia service, outside the three
homepage recommendations.

If Payload fails or takes over 300 ms, the
page renders without the optional link. This limits rendering time without
cancelling a database query already in progress. The article and list still
read the published version directly. The editorial context and fallback graphic
in `src/lib/jellyfin_note.ts` apply only to that slug. When changing the article,
review its summary, test limitations and diagram together. A CMS cover takes
precedence over the diagram.

Password reset emails use the same `SMTP_*` settings as the contact form and
require `PAYLOAD_PUBLIC_SERVER_URL` for a usable reset link. Without SMTP,
email delivery fails explicitly; reset tokens are not logged to the console.
No email is needed for the initial account setup or normal editing.

## Client quotes

Open **Wyceny → Create New** in Payload to prepare a private, branded offer:

1. Enter the offer number, title, client and issuer details, language (Polish or
   English), currency, issue date and validity deadline. Deadlines on the client
   page and PDF include the time in Warsaw.
2. Add the introduction, scope, timeline, assumptions, exclusions and payment
   terms. Create up to five alternative packages and optional additions. Each
   item has a quantity, unit, net unit price and VAT rate. A percentage discount
   applies to all selected items. Totals round each line to the currency's minor
   unit, then apply the discount and VAT; both the page and PDF use this rule.
3. In the access settings, set a password of 12–256 characters and enable
   sharing. Optionally set a separate access expiry and enable online acceptance.
   A validity deadline stops acceptance; access expiry also hides the document.
4. Save a draft and use **Podgląd roboczy** in **Udostępnianie oferty** to review it.
   This preview requires your CMS login and does not accept client approvals.
   **Publish** makes the saved content available through the client link.
5. Use **Kopiuj link** and share the password separately. The client opens the
   offer at `/quotes/<random-id>/`, selects a package and additions, and downloads
   a PDF of that selection. PDF generation runs locally with embedded fonts;
   it does not send the offer to an external service.

Saving a new draft leaves the published version visible. Publishing revised
conditions invalidates an older acceptance form. Changing the password and
publishing it invalidates existing access sessions. Disabling sharing and
publishing the change revokes page and PDF access. Sessions last eight hours.
**Close access** revokes the current browser's grant in PostgreSQL. Other
recipients keep their sessions. Each quote permits ten unlock attempts per
client IP per 15 minutes. Recipients sharing a public IP share that allowance.
A separate limit bounds concurrent password checks across all app instances.

Online acceptance records the client's entered name/email, the time, selected
items, totals and the exact offer revision. It does not verify ownership of the
entered email address. Accepted content is locked against edits. Use Payload's
**Duplicate** action for a new proposal: the copy is a draft with a new link,
no password and no acceptance; give it a new offer number and password before
publishing. Access can still be revoked for an accepted offer.

Quotes and their version history require CMS authentication through the REST
API. Client access is checked on the server for both the page and PDF; private
responses are not cached or indexed. Keep `PAYLOAD_SECRET` stable and configure
`PAYLOAD_PUBLIC_SERVER_URL` to the exact HTTPS origin clients use. The public
edge must overwrite client-supplied forwarding headers with the actual client
address. Migration `20261202_000000_quote_grants` adds per-session revocation
and password-check slots to the existing quote schema. On upgrade, recipients
with old cookies must unlock once more. Back up PostgreSQL before deployment.
No confidential attachments are stored in the existing public media library.

## Persistence and schema changes

Compose keeps three named volumes:

- `postgres-data`: posts, quotes, acceptances, rate limits, users, sessions,
  versions and media metadata.
- `media-data`: uploaded image files and generated thumbnails.
- `contact-data`: existing contact-form rate limits and quarantined submissions.

`docker compose down` preserves these volumes. `docker compose down --volumes`
erases them. Back up both PostgreSQL and the media volume, as well as `.env`.
For example, export the database before deploying a schema change:

```bash
docker compose exec -T db pg_dump -U cwb -d cwb -Fc > cwb-backup.dump
```

The committed initial migration creates the database schema automatically when
Payload initializes in production. The health endpoint `/api/health/` checks the
CMS database, so the container becomes healthy only after initialization succeeds.
The standalone image builds without a database connection. Automatic schema push
is disabled in every environment; schema changes must have committed migrations.

The image build also runs `scripts/verify-sharp.mjs` in the final runtime stage.
It loads Sharp, processes a small image, loads the PostgreSQL driver and serializes
a query using only the standalone dependencies, without connecting to a database.
After `next build`, `scripts/prepare-standalone-dependencies.mjs` copies the complete
Sharp, `semver` and `pg-protocol` packages into standalone, preserving their resolved
package paths. This prevents incomplete standalone copies from omitting Sharp's
`dist/channel.mjs`, `semver/functions/compare-build.js` or PostgreSQL's protocol
serializer, even when files were listed in the trace manifest. Run
`pnpm test:standalone` to verify packaging repair with flat and pnpm layouts.

After changing a collection or editor configuration:

```bash
pnpm generate:types
pnpm generate:importmap
pnpm payload migrate:create descriptive_change_name
pnpm payload migrate
pnpm lint
```

Commit generated types, the import map, and migration files including the JSON
schema snapshot. Check the generated SQL before deployment. Production uses
`prodMigrations` bundled into the standalone server and runs pending migrations
on initialization. This Compose setup is designed for one web replica; coordinate
migrations separately before introducing multiple replicas.

## Development outside Docker

You can run Next.js on the host while retaining PostgreSQL in the same project:

```bash
pnpm cms:setup
docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d db
pnpm payload migrate
pnpm dev
```

The development override exposes PostgreSQL only at `127.0.0.1:54329`.
`cms:setup` writes a matching host `DATABASE_URL`. If you change `POSTGRES_PORT`,
update that URL as well. Do not run the production web container and host dev
server on the same HTTP port. Host development stores uploads in `storage/media`;
the production container uses its own media volume.

## Design tooling

Use the separately installed Impeccable skill or plugin. Git ignores its local
copies, agent definitions, hooks and `.impeccable/` project state. Generated
live-session data is also excluded from the Docker build context.

## Runtime configuration

See `.env.example` for all settings. Required Compose variables are
`PAYLOAD_SECRET` and `POSTGRES_PASSWORD`; use a URL-safe database password
(`cms:setup` generates hex). Keep both stable between restarts. Changing
`POSTGRES_PASSWORD` in `.env` does not rotate an existing database user's password.

The contact form still uses:

- `CONTACT_FORM_SECRET`: stable signing secret for contact challenges.
- `CONTACT_STORAGE_DIR`: dedicated private state directory, set by Compose.
  Host runs default to `.cwb-contact` in the service account's home directory.
- `CONTACT_RECIPIENT` / `CONTACT_FROM`: mailbox and sender address.
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`:
  SMTP delivery settings. `SMTP_SECURE=true` enables implicit TLS, usually on 465;
  `false` requires STARTTLS, usually on 587. Both modes verify certificates and
  reject plaintext delivery for contact and CMS emails.

Contact rate limits count submissions by client IP in `contact-state.sqlite`.
Existing IP counters carry forward. The form treats the submitted email as a
reply address. Active keys are capped at 4,096. Quarantine records are limited
to one MiB in total. The Node server keeps seven UTC calendar days of quarantine
records and removes older partitions on startup and at midnight UTC, even when
nobody submits the form.

On host upgrades using the default storage location, cleanup also checks the
old `cwb-contact/quarantine` under the system temporary directory. If ownership
or permissions cannot be verified, the server logs a warning. Inspect that
directory as the service owner before removing any remaining expired inquiries.

## Dependency updates

Renovate tracks npm dependencies, pnpm and its overrides, Dockerfile and
Compose images, GitHub Actions, the CI Node.js version and the browser
debugger's pinned npm package. Renovate waits at least one day for new
versions in the pnpm project so the frozen install can pass pnpm's release
age check. Minor, patch and digest updates can merge automatically. Major
upgrades stay in separate PRs for manual review.

Keep `build` from GitHub Actions required on `main` and require branches to
be up to date. GitHub enforces these settings before auto-merge. If you
rename the job in `.github/workflows/build-check.yml`, update the required
check in branch protection as well.

## Verification

```bash
pnpm lint
pnpm test:seo
pnpm test:contact
pnpm test:services
pnpm test:quotes
pnpm test:security
pnpm test:security:tls
pnpm build
docker compose config --quiet
```

Security checks use Node.js 26, Python 3, OpenSSL, and a local Docker daemon.
They default to the `desktop-linux` context; on Linux use
`SECURITY_TEST_DOCKER_CONTEXT=default` when that context points to the local Unix
socket. They use disposable fixtures and certificates, not production services.

SEO checks cover pagination URLs, article social images, the eight service pages,
public media crawling and the scope of Payload's theme headers. CMS regression
checks also verify generated metadata, structured data, image privacy and a real
paginated list of published posts. Against a running production build with its
CMS database, run `SEO_TEST_URL=http://127.0.0.1:3100 pnpm test:seo:http` for
read-only checks of sitemap URLs, metadata, service discovery, links and images.
The [December UX audit](docs/design/2026-12-13-audit.md) and
[SEO audit](docs/seo/2026-12-13-audit.md) describe the public site before this
revision. [DESIGN.md](DESIGN.md) records the layout and interaction rules.
The [SEO audit from 2026-10-09](docs/seo/2026-10-09-audit.md) records the
service expansion, article images and earlier verification.
The [SEO audit from 2026-09-19](docs/seo/2026-09-19-audit.md) records findings,
prepared changes, production follow-ups and verification limitations.

The [Signal redesign verification](docs/design/2026-10-09-signal.md) records the
public-page layout, service navigation, motion controls and browser checks.
`pnpm test:services` covers all eight specialty mappings, deep links and contact
destinations. It also runs in the build-check workflow.

### Public browser checks

Use a local build with its test database. The suite checks all eight service
pages, the mobile layout, Back and reload, motion controls, keyboard order,
404 recovery and the contact form. It intercepts all form submissions before
they can reach the server. It also follows the Jellyfin note if published.

```bash
pnpm exec playwright install chromium --only-shell
CWB_TEST_URL=http://127.0.0.1:3100 pnpm test:site:browser
```

Set `CWB_TEST_CHANNEL=chrome` to use an installed Chrome. To check the other
engines, install them with `pnpm exec playwright install firefox webkit` and
run the same command with `CWB_TEST_ENGINE=firefox` or `CWB_TEST_ENGINE=webkit`.
The default test URL is `http://127.0.0.1:3100`. Only loopback URLs are accepted.

Next.js 16.5.1 returns HTTP 404, a missing-page title and `noindex` for unknown
services, missing articles and invalid pagination. On these dynamic errors the
recovery links appear after hydration. The framework returns an empty body to
visitors without JavaScript. Completely unmatched paths have a separate HTML
fallback. The browser suite checks the links and the HTTP suite checks status
and indexing directives separately.

### Local interaction events

Public pages emit `cwb:interaction` on `window`. The detail contains only
`action`, a page category (`source`) and a validated service ID or `null`.
The site does not store or transmit these events. A listener can distinguish
`home_service_select`, `article_to_service`, `start_contact`, `email_link` and
`brief_accepted`. The last event means the API returned a successful response
with status `sent`. It cannot confirm delivery or a new client. Opening a
mail link is a separate action. Form contents and full URLs are excluded.

### CMS checks

Run the CMS regression checks against a disposable local stack. The test writes
and removes its own records; bootstrap mode is only for an empty test database:

```bash
WEB_PORT=3100 docker compose -p cwb-cms-test up --build -d --wait
CMS_TEST_ALLOW_WRITES=1 CMS_TEST_BOOTSTRAP=1 \
  CMS_TEST_RESTART_PROJECT=cwb-cms-test pnpm test:cms
docker compose -p cwb-cms-test down --volumes
```

When using Docker Desktop with another context active, use
`docker --context desktop-linux compose ...` and pass
`CMS_TEST_DOCKER_CONTEXT=desktop-linux` to the regression command. The script
accepts `CMS_TEST_URL` (default `http://127.0.0.1:3100`) and existing test credentials
through `CMS_TEST_EMAIL` / `CMS_TEST_PASSWORD`. It checks authentication, draft
privacy, publishing, uploads, rendering, sitemap updates, revisions, validation,
JSON-LD escaping, unpublishing, and optionally database/media persistence across
a restart. CI runs these checks against the production Compose image.

Quote calculation, credential, collection-hook and PDF regressions run with
`pnpm test:quotes`. Run the HTTP/database quote regression against the same
disposable local stack and existing test administrator:

```bash
CMS_TEST_ALLOW_WRITES=1 CMS_TEST_URL=http://127.0.0.1:3100 \
  CMS_TEST_EMAIL=local-test@example.test CMS_TEST_PASSWORD='<test-password>' \
  pnpm test:quotes:integration
```

It checks draft/API/page/PDF privacy, password changes and expiry, selected
totals, duplicate reset, concurrent acceptance, immutable accepted content and
durable login limits and session revocation. Pass `--browser` with Chromium
installed to check that a recipient can retry a busy verifier and open the
quote. The script refuses remote hosts and cleans up its own
quotes. Use the production server for the cache-header checks; for development
only, `CMS_TEST_DEV=1` allows Next.js's development `no-cache` header.

With the same disposable administrator account, run the browser regression:

```bash
pnpm exec playwright install chromium --only-shell
CMS_TEST_URL=http://127.0.0.1:3100 \
  CMS_TEST_EMAIL=local-test@example.test CMS_TEST_PASSWORD='<test-password>' \
  pnpm test:cms:browser
```

It opens the quote acceptance JSON editor without saving a record, blocks
external editor resources, and verifies the local Monaco instance and JSON worker.
The existing Gravatar avatar image remains allowed.

Linting uses Oxlint and `eslint-plugin-simple-import-sort`; `pnpm lint:fix`
applies automatic fixes. The generated Payload import map is excluded from
linting. Type checking remains part of `pnpm build`.

Run `pnpm test:dependencies` to check Payload's merge behavior and the sanitizer
loaded by Monaco. These checks also run in `pnpm test:security`.
Monaco 0.58.0 bundles DOMPurify 3.4.17. During installation, pnpm applies
the Monaco patch so the editor uses the DOMPurify version pinned in
`pnpm-workspace.yaml`. The CMS provider loads this editor and its workers
locally before mounting the editing interface.

## Contributions

While I appreciate your interest, I am not currently accepting pull requests for this project.

## License

This project is licensed under the MIT License. See the LICENSE.md file for details.

## Contact

Feel free to contact me at [mail@wojciechbajer.com] for any questions or feedback.
