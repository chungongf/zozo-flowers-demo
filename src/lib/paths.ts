export const BASE_PATH = "/zozo-flowers-demo";

export const SITE_URL = "https://chungongf.github.io/zozo-flowers-demo";

/** Prepend the GitHub Pages project subpath to a local public asset path. */
export function withBasePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized.startsWith(`${BASE_PATH}/`) || normalized === BASE_PATH) {
    return normalized;
  }
  return `${BASE_PATH}${normalized}`;
}
