// The external static host does not serve Lovable's asset infrastructure.
// Keep the original pointers and resolve media through the public asset host.
const assetOrigin = "https://be-kaizen-guide.lovable.app";

export function assetUrl(asset: { url: string }): string {
  return new URL(asset.url, assetOrigin).href;
}