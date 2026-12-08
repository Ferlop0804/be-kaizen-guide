# Project architecture

- Resolve CDN pointer media with `assetUrl` from `src/lib/assets.ts`; the public Lovable asset origin serves these files even when the site runs on external static hosting, which does not serve `/__l5e/assets-v1/`.