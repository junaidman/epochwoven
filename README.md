# Epochwoven

Independent documentary journal exploring history, science and human stories.

[Live website](https://epochwoven.mohammadjunaidratherpaymentgat.workers.dev)

This repository contains the current deployed standalone Cloudflare Worker implementation, not the earlier Next.js prototype. Logos are embedded in the Worker source. Features include article search, article-specific metadata, sharing, Terms of Use and Privacy Policy.

## Development

```sh
npm install
npm run dev
```

## Deployment

Authenticate with Cloudflare (`npx wrangler login`) and run `npm run deploy`. The configuration targets the `epochwoven` Worker in the authenticated account. No credentials are included.

## Content reuse

Articles may be used as research sources with visible Epochwoven attribution in videos. See the [Terms of Use](https://epochwoven.mohammadjunaidratherpaymentgat.workers.dev/terms) for details. Public source visibility does not by itself grant a software license.
