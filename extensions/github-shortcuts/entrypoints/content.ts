import { defineContentScript } from "wxt/utils/define-content-script";

import { showShortcuts } from "../src/settings";

const STYLE_ID = "github-shortcuts-badges";

// GitHub does not mark its tabs with their shortcuts, so the list lives here,
// keyed by each tab's data-tab-item.
const TAB_SHORTCUTS = {
  code: "g c",
  issues: "g i",
  "pull-requests": "g p",
  discussions: "g g",
  actions: "g a",
  projects: "g b",
  wiki: "g w",
  "security-and-quality": "g s",
};

// The badge hangs from the label because GitHub draws the selected tab's
// underline with the link's own ::after.
const label = (tab: string) =>
  `nav[aria-label="Repository"] a[data-tab-item="${tab}"] [data-component="text"]::after`;

const BADGE_CSS = `
${Object.keys(TAB_SHORTCUTS).map(label).join(",\n")} {
  background: hsla(210deg 29% 70% / 0.2);
  margin-left: 6px;
  padding: 2px 5px;
  border-radius: 6px;
  font: 400 11px/1 monospace;
  white-space: nowrap;
}
${Object.entries(TAB_SHORTCUTS)
  .map(([tab, keys]) => `${label(tab)} { content: "${keys}"; }`)
  .join("\n")}
`;

function render(visible: boolean) {
  const existing = document.getElementById(STYLE_ID);
  if (!visible) {
    existing?.remove();
    return;
  }
  if (existing) return;

  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = BADGE_CSS;
  document.head.appendChild(style);
}

export default defineContentScript({
  matches: ["https://github.com/*"],
  async main(ctx) {
    render(await showShortcuts.getValue());
    ctx.onInvalidated(showShortcuts.watch(render));
  },
});
