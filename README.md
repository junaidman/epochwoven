# Epochwoven

[Live site](https://epochwoven.mohammadjunaidratherpaymentgat.workers.dev) · [Publishing guide](blog/_README.md)

Write articles in `blog/` with JSON front matter using `_template.md`. Commit to main to publish automatically on the live Worker. Cloudflare Workers Builds deploys each push to main; Wrangler compiles the Markdown files directly into the Worker. Invalid published articles fail the build rather than replacing the live site. Drafts are public on GitHub, even when hidden from the site.

## Development

`npm install` and `npm run dev` for the Worker. `npm run deploy` after Cloudflare authentication. The separate Next.js source in `nextjs/` uses the same blog files at build time; run `cd nextjs && npm install && npm run build`. Next.js preview requires a rebuild for updates.

Software: MIT. Editorial content and brand: see CONTENT-LICENSE.md.
