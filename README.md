# landing-page

Personal project landing page at [me.mavz.eu](https://me.mavz.eu) where each project is rendered as an interactive holographic trading card. Built with Svelte 5, TypeScript, Vite, and `hover-tilt`, deployed to Cloudflare Workers.

## Development

```sh
bun install
bun run dev
bun run check
bun run build
bun run deploy
```

## Configuration

- Site metadata and project cards live in `src/data/projects.ts`.
- Cloudflare Workers routing and static asset settings are in `wrangler.toml`.
