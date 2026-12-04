# Release an extension

Set the new `version` in `extensions/<name>/package.json`, rewrite
`extensions/<name>/release-notes.md`, and merge. The notes start with this line:

```text
<name> <version> is out.
```

Then tag the merged commit:

```sh
git tag -m "<name> <version>" <name>-v<version>
git push origin <name>-v<version>
```

The [release workflow](../.github/workflows/release.yml) publishes a GitHub
release with the files [Install an extension](install.md) lists. Its body is the
release notes and a link to the install page. From the extension's second
release on, GitHub's list of changes follows.

## Jobs

| Job       | What it does                                                                  |
| --------- | ----------------------------------------------------------------------------- |
| `build`   | Checks the version and notes, runs `bun run check`, zips and checks the zips. |
| `sign`    | Sends the Firefox build and its sources to Mozilla and downloads the `.xpi`.  |
| `publish` | Creates the release. With an `.xpi`, updates the file Firefox copies read.    |

Pull requests and manual runs do the `build` job for every extension and publish
nothing.

## Mozilla signing

`sign` runs for an extension that has a Firefox
[`update_url`](add-an-extension.md#ask-mozilla-to-sign-it). It needs two
repository secrets from the
[addons.mozilla.org API keys page](https://addons.mozilla.org/developers/addon/api/key/):

```sh
gh secret set AMO_API_KEY
gh secret set AMO_API_SECRET
```

Without them the job warns, and the release has no `.xpi`.

## Failed runs

- The workflow refuses a tag that already has a release. To change a published
  release, including to add an `.xpi`, release a new version.
- If a job fails before the release exists, fix the cause and use Re-run failed
  jobs.
- Mozilla accepts each version number once. If `sign` fails after Mozilla
  received the upload, release a new version.
- `sign` waits 20 minutes for Mozilla's approval.

## Build the zips locally

```sh
bun run zip
EXTENSION=github-shortcuts bun run zip
```

The zips land in `extensions/<name>/.output/`.
