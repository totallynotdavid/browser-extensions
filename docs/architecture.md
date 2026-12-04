# Architecture

The repository is one Bun workspace. Each folder under `extensions/` is a
separate [WXT](https://wxt.dev) project that builds a Chromium and a Firefox MV3
extension.

## From source to release

```text
extensions/<name>/          entrypoints/, assets/icon.svg, wxt.config.ts
        |  wxt build, wxt zip
extensions/<name>/.output/  chrome-mv3/, firefox-mv3/, *.zip
        |  .github/workflows/release.yml
GitHub release <name>-v<version>
```

## GitHub Shortcuts

- [`entrypoints/content.ts`](../extensions/github-shortcuts/entrypoints/content.ts)
  injects one style element that draws a badge after each known tab label.
- [`src/settings.ts`](../extensions/github-shortcuts/src/settings.ts) defines
  the stored switch. The content script watches it.
- [`entrypoints/popup/main.ts`](../extensions/github-shortcuts/entrypoints/popup/main.ts)
  writes it.

## Peru Press

- [`src/rules.ts`](../extensions/peru-press/src/rules.ts) lists the blocked
  requests per site and builds `declarativeNetRequest` rules from them.
- [`entrypoints/background.ts`](../extensions/peru-press/entrypoints/background.ts)
  replaces the session rules when the background script starts.

## Release scripts

- [`scripts/verify-release.ts`](../scripts/verify-release.ts) compares the tag,
  `package.json`, the release notes and the built manifests.
- [`scripts/signed-extensions.ts`](../scripts/signed-extensions.ts) lists the
  extensions Mozilla signs.
- [`scripts/verify-sources.ts`](../scripts/verify-sources.ts) rebuilds each of
  them from its sources zip and compares the result.
- [`scripts/update-manifest.ts`](../scripts/update-manifest.ts) writes the file
  Firefox reads to find an update.
