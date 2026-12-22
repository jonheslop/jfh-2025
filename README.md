# JFH 2025

The 2025 build of my personal site.

Built with Astro, hosted on Cloudflare with Workers.

## Development and deployment

Use Bun to install dependencies and run the project:

- `bun run dev` starts the Astro development server.
- `bun run check` checks the project types.
- `bun run preview` builds the site and previews the production build locally.
- `bun run deploy` builds and deploys to Cloudflare Workers using `cf`.

Cloudflare configuration lives in `cloudflare.config.ts`. The adapter generates
its worker and static asset output at build time. To validate a deployment
without uploading it, run `bun run deploy --dry-run`.

If Cloudflare Workers Builds is configured with a Wrangler deploy command,
change it to `bun run deploy` when switching to this configuration. If CI already
runs the build step, use `bun run deploy --prebuilt` to deploy the existing
Cloudflare Build Output instead of rebuilding.
