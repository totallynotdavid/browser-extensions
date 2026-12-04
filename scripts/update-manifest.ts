// Prints the Firefox update manifest that points installed copies at a signed
// XPI. Reads the XPI's manifest.json on stdin; takes the XPI's download URL.
const link = process.argv[2];
if (!link) {
  console.error("usage: update-manifest.ts <xpi-url> < manifest.json");
  process.exit(2);
}

const manifest = await Bun.stdin.json();
const id: string = manifest.browser_specific_settings.gecko.id;

console.log(
  JSON.stringify(
    {
      addons: {
        [id]: { updates: [{ version: manifest.version, update_link: link }] },
      },
    },
    null,
    2,
  ),
);
