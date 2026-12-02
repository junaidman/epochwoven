# Publishing articles

Copy `_template.md` to a new filename such as `my-first-article.md`. Replace the JSON header fields and Markdown body. Set `draft` to false (or omit it) and commit to main. The Worker discovers public blog files automatically, normally refreshing approximately every two minutes plus page caching. Required: slug, title, description, thumbnail (HTTP(S) URL), date (YYYY-MM-DD), category. Optional: author, tags, draft. Use unique lowercase slugs. Files beginning with underscore are ignored. Draft files are still public in GitHub.

Markdown supports headings, images, links, bold, italics, strikethrough, lists, quotes, code blocks, simple tables and horizontal rules. For videos add a separate line `::video https://www.youtube.com/watch?v=VIDEO_ID` or a direct MP4/WebM/Ogg URL. Raw HTML is escaped. The current Worker supports up to 40 article files; GitHub limits and outages can delay refresh. Next.js static export needs a rebuild for new content.
