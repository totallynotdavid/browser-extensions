# Agent rules

- Set up and check a change as [contributing](.github/contributing.md) says. Run
  `bun run check` before you finish.
- Read [the architecture](docs/architecture.md) before you change a module.
- Do not change a Firefox `gecko.id` or `update_url`. Installed copies depend on
  both.
- Keep each extension's folder name equal to its `package.json` name.
