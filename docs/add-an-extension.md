# Add an extension

```sh
mkdir -p extensions/<name>/assets extensions/<name>/entrypoints
cp extensions/peru-press/{package.json,wxt.config.ts,tsconfig.json,vitest.config.ts} extensions/<name>/
cp extensions/peru-press/assets/icon.svg extensions/<name>/assets/
```

The root scripts and CI pick up every folder under `extensions/`.

1. In `package.json`, set `name` to the folder's name, then set `version` and
   `description`.
2. In `wxt.config.ts`, set the manifest's name, description, permissions and
   Firefox `gecko.id`.
3. In `assets/icon.svg`, change the letter and the color. The build renders the
   icons from this file.
4. Add code under `entrypoints/` and tests under `tests/`.
5. Write `release-notes.md`. Its first line is `<name> <version> is out.`.
6. Add a page in `docs/` and a row in the [README](../README.md) table.
7. Run `bun install`, then `bun run check`.

## Ask Mozilla to sign it

Add these to `wxt.config.ts`, as
[GitHub Shortcuts](../extensions/github-shortcuts/wxt.config.ts) does:

- `browser_specific_settings.gecko.update_url`, ending in
  `/releases/download/updates/<name>.json`. Installed copies keep this URL, so
  do not change it after a release.
- `zip.sourcesRoot: "../.."`, so the sources zip holds the workspace and its
  lockfile.
