# CWB

Keep the public Next.js `(frontend)` routes separate from Payload `(payload)`. Services and process copy live in [siteContent.ts](src/static/siteContent.ts). Payload owns posts. Show only published posts on public pages, even to signed-in editors. Keep secrets server-side. Preserve contact protections and the direct email fallback.

For public UI, follow [PRODUCT.md](PRODUCT.md) and [DESIGN.md](DESIGN.md). Use the [project design skill](.agents/skills/design-taste-frontend/SKILL.md) when a user installation has the same name. The three tailored skills in this repository (`design-taste-frontend`, `gpt-taste`, `full-output-enforcement`) are maintained locally.

Use the Node and pnpm versions specified by the project. Verify the Docker context before running local checks. See [README.md](README.md) for local setup and the separate deployment procedure. The CMS regression may publish and remove its fixtures on the disposable local stack. Live publication, real enquiries and remote deployment require explicit authorization.
