# Project architecture

- Resolve CDN pointer media with `assetUrl` from `src/lib/assets.ts`: Netlify proxies `/__l5e/assets-v1/` on bekaizen-ai.com, while other static hosts use the public Lovable asset origin.
- Keep the `/__l5e/assets-v1/` proxy as the first line of `public/_redirects`: Netlify applies `_redirects` before `netlify.toml`, so the SPA catch-all would otherwise swallow media.
