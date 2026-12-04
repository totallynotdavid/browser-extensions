# browser-extensions

Small browser extensions for Chromium and Firefox, built with
[WXT](https://wxt.dev). You install them from GitHub releases or from a local
build, not from a browser store.

![GitHub repository tabs with a shortcut badge next to each label](docs/images/github-shortcuts-tabs.png)

## Install

Download an extension's zip from
[Releases](https://github.com/totallynotdavid/browser-extensions/releases) and
load it as [Install an extension](docs/install.md) describes.

## Build from source

With [mise](https://mise.jdx.dev) installed:

```sh
mise install
bun install --frozen-lockfile
bun run build
```

Then open `chrome://extensions`, turn on Developer mode, choose Load unpacked
and select `extensions/github-shortcuts/.output/chrome-mv3`.

## Extensions

| Extension                                    | What it does                                                         |
| -------------------------------------------- | -------------------------------------------------------------------- |
| [GitHub Shortcuts](docs/github-shortcuts.md) | Shows the keyboard shortcut next to each tab of a GitHub repository. |
| [Peru Press](docs/peru-press.md)             | Blocks the paywall scripts on Grupo El Comercio news sites.          |

## Links

- [Manual](docs/README.md)
- [Contributing](.github/contributing.md)
- [License](LICENSE)
