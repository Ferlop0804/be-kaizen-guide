const assetOrigin = "https://be-kaizen-guide.lovable.app";
const netlifyHosts = new Set(["bekaizen-ai.com", "www.bekaizen-ai.com"]);

export function assetUrl(asset: { url: string }): string {
  // Netlify proxies these paths so strict notebook networks only contact the site origin.
  if (typeof window !== "undefined" && netlifyHosts.has(window.location.hostname)) {
    return asset.url;
  }

  // Other static hosts cannot proxy the asset infrastructure, so use its public origin.
  return new URL(asset.url, assetOrigin).href;
}