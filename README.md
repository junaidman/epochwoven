# Epochwoven

Independent documentary journal. [Live website](https://epochwoven.mohammadjunaidratherpaymentgat.workers.dev).

## Source structure

- `worker.js`: complete source of the currently deployed standalone Cloudflare Worker, including embedded assets.
- `wrangler.jsonc`: configuration for the live Worker.
- `nextjs/`: separate Next.js App Router implementation of the same journal with components, routes, styles, article data and logo assets. Not yet build-tested or deployed.
- `LICENSE`: MIT software license.
- `CONTENT-LICENSE.md`: separate article and brand attribution policy.

## Existing Worker

```sh
npm install
npm run dev
```

To deploy to the authenticated Cloudflare account, use `npx wrangler login` and `npm run deploy`. This targets the `epochwoven` Worker.

## Next.js implementation

```sh
cd nextjs
npm install
npm run dev
```

Build with `npm run build`. This creates a static export in `out/`. The supplied Wrangler configuration uses a distinct Worker name (`epochwoven-next-preview`) to avoid replacing the existing live site during testing. Run `npm run deploy` after a successful build if you want to deploy that preview. The production site URL used for sharing and metadata is set in `nextjs/lib/site.js`.

## License

The software is MIT-licensed. Editorial content and branding are excluded; see [CONTENT-LICENSE.md](CONTENT-LICENSE.md). No credentials are committed.
