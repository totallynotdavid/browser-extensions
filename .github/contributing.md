# Contributing

Install [mise](https://mise.jdx.dev), then:

```sh
mise install
bun install --frozen-lockfile
bun run check
```

`bun run check` lints, type-checks, tests and builds every extension. It writes
no source files. CI runs it on each pull request.

| Command             | What it does                         |
| ------------------- | ------------------------------------ |
| `bun run fix`       | Applies safe lint fixes and formats. |
| `bun run lint`      | Runs oxlint and the format check.    |
| `bun run typecheck` | Type-checks every extension.         |
| `bun run test`      | Runs every extension's tests.        |
| `bun run build`     | Type-checks, tests and builds.       |

To develop one extension with reload on edit:

```sh
bun run --cwd extensions/<name> dev
bun run --cwd extensions/<name> dev:firefox
```

Open a pull request against `master`. Update the extension's page in `docs/`
when you change what it does.
