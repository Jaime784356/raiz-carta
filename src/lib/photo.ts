// Lovable serves the photos from /__l5e/, which does not exist on GitHub Pages. There the site
// uses the copies saved in src/assets/ with the same name (e.g. raiz-hero.jpg), bundled by Vite.
const localPhotos = import.meta.glob<string>("../assets/*.jpg", {
  eager: true,
  query: "?url",
  import: "default",
});

type PhotoAsset = { url: string; original_filename: string };

/** URL of a photo, or undefined when this build has no copy of it. */
export function photoUrl(asset: PhotoAsset): string | undefined {
  if (import.meta.env.BASE_URL === "/") return asset.url;
  return localPhotos[`../assets/${asset.original_filename}`];
}
