// Mozilla reviewers rebuild a signed add-on from its sources zip. For each
// extension that Mozilla signs, do the same and compare with our build.
// EXTENSION limits the check to one extension. Run after `bun run zip`.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

import { signedExtensions } from "./signed-extensions";

const names = signedExtensions().filter(
  (name) => !process.env.EXTENSION || name === process.env.EXTENSION,
);

for (const name of names) {
  const output = resolve(`extensions/${name}/.output`);
  const zips = readdirSync(output).filter((file) =>
    file.endsWith("-sources.zip"),
  );
  if (zips.length !== 1) {
    throw new Error(
      `${name}: expected one sources zip in ${output}, found ${zips.length}`,
    );
  }

  const copy = mkdtempSync(join(tmpdir(), "sources-"));
  try {
    const run = (command: string, ...args: string[]) =>
      execFileSync(command, args, {
        cwd: copy,
        stdio: "inherit",
        env: { ...process.env, MISE_TRUSTED_CONFIG_PATHS: copy },
      });
    run("unzip", "-q", join(output, zips[0]));
    run("bun", "install", "--frozen-lockfile");
    run("bun", "run", "--cwd", `extensions/${name}`, "build:firefox");
    run(
      "diff",
      "-r",
      join(output, "firefox-mv3"),
      `extensions/${name}/.output/firefox-mv3`,
    );
  } finally {
    rmSync(copy, { recursive: true, force: true });
  }
  console.log(`${name}: the sources zip rebuilds the Firefox build`);
}
