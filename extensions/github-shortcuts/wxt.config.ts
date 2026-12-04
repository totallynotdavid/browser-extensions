import { defineConfig } from "wxt";

export default defineConfig({
  imports: false,
  modules: ["@wxt-dev/auto-icons"],
  autoIcons: { baseIconPath: "assets/icon.svg", developmentIndicator: false },
  // AMO reviewers rebuild from this zip, so it holds the whole workspace and
  // its lockfile.
  zip: { sourcesRoot: "../..", excludeSources: ["**/node_modules/**"] },
  manifest: ({ browser }) => ({
    name: "GitHub Shortcuts",
    description:
      "Shows the keyboard shortcut next to each tab of a GitHub repository.",
    permissions: ["storage"],
    ...(browser === "firefox" && {
      browser_specific_settings: {
        gecko: {
          id: "github-shortcuts@totallynotdavid",
          data_collection_permissions: { required: ["none"] },
          // Installed copies keep this URL, so it must never move.
          update_url:
            "https://github.com/totallynotdavid/browser-extensions/releases/download/updates/github-shortcuts.json",
        },
      },
    }),
  }),
});
