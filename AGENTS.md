# Project architecture

- Resolve CDN pointer media with `assetUrl` from `src/lib/assets.ts`: Netlify proxies `/__l5e/assets-v1/` on bekaizen-ai.com, while other static hosts use the public Lovable asset origin.