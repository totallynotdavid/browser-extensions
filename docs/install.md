# Install an extension

Each [release](https://github.com/totallynotdavid/browser-extensions/releases)
holds one extension at one version:

| File                                | Use                          |
| ----------------------------------- | ---------------------------- |
| `<extension>-<version>-chrome.zip`  | Chrome and other Chromium    |
| `<extension>-<version>.xpi`         | Firefox, signed by Mozilla   |
| `<extension>-<version>-firefox.zip` | Firefox, as a temporary load |
| `SHA256SUMS`                        | Checksums of the files above |

A release has an `.xpi` only when Mozilla signed that version.

To check a download, put `SHA256SUMS` next to it and run:

```sh
sha256sum --ignore-missing -c SHA256SUMS
```

## Chromium

1. Unzip the Chrome zip into a folder you will keep.
2. Open `chrome://extensions` and turn on Developer mode.
3. Choose Load unpacked and select the folder.

Leave Developer mode on. Chrome does not run an unpacked extension without it.

To update, replace the folder's contents with the new zip's contents and press
the reload button on the extension's card. Chrome does not update it for you.

To run an extension that has no release, [build it](#build-from-source) and load
`extensions/<name>/.output/chrome-mv3` the same way.

## Firefox

With an `.xpi`: download it, open `about:addons`, and choose Install Add-on From
File in the gear menu. Firefox updates the add-on from later signed releases.

Without one: open `about:debugging#/runtime/this-firefox`, choose Load Temporary
Add-on and select the Firefox zip. Firefox removes a temporary add-on when it
closes.

## Build from source

With [mise](https://mise.jdx.dev) installed:

```sh
mise install
bun install --frozen-lockfile
bun run build
```

Each build lands in `extensions/<name>/.output/`.
