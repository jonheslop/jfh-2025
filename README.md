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

Cloudflare Workers Builds keeps its commands in the dashboard, under the Worker's
Settings > Build, not in this repo. They should be:

- Build command: `bun run build`
- Deploy command (production branch): `bunx cf deploy --prebuilt`
- Preview command (other branches): `bunx cf workers versions create --prebuilt`

`--prebuilt` uploads the output of the build step instead of building again.
