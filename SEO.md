# SEO and publishing

Canonical site: https://mohammadjunaid.site. The www hostname and workers.dev address redirect to the canonical domain.

- /sitemap.xml: all published articles and their thumbnail/inline image URLs.
- /news-sitemap.xml: articles explicitly marked `news: true` (or categorized News) published within the past 48 hours. Do not mark evergreen articles as news.
- /rss.xml: newest published articles, titles, descriptions, dates and thumbnail URLs.
- /robots.txt: links to both sitemaps.

Every article has canonical metadata, Open Graph and Twitter image metadata, and BlogPosting or NewsArticle JSON-LD. Optional JSON header fields: `modified` (YYYY-MM-DD), `news` (boolean), `imageWidth` and `imageHeight` (actual integer pixels). Use a representative image at least 1200 pixels wide for Discover. A valid sitemap and metadata do not guarantee Google indexing, Google News or Discover placement. Submit the sitemap in Search Console.

All feeds use the durable KV publication snapshot and update after successful scheduled sync, plus short cache expiry.
