import { existsSync, readdirSync, readFileSync } from "node:fs";

// An extension asks for Mozilla signing by giving its Firefox build an
// update_url. Reads the built manifests.
export function signedExtensions(): string[] {
  return readdirSync("extensions").filter((name) => {
    const path = `extensions/${name}/.output/firefox-mv3/manifest.json`;
    if (!existsSync(path)) return false;
    const manifest = JSON.parse(readFileSync(path, "utf8"));
    return Boolean(manifest.browser_specific_settings?.gecko?.update_url);
  });
}
