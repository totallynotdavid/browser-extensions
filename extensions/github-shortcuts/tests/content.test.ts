import { beforeEach, describe, expect, it } from "vitest";
import { fakeBrowser } from "wxt/testing/fake-browser";
import { ContentScriptContext } from "wxt/utils/content-script-context";

import content from "../entrypoints/content";
import { showShortcuts } from "../src/settings";

function badgeStyles() {
  return [...document.head.querySelectorAll("style")].filter((style) =>
    style.textContent.includes('content: "g c"'),
  );
}

// happy-dom computes no pseudo-element styles, so match each content rule
// against the page.
function badgeFor(element: Element) {
  const rules = badgeStyles().flatMap((style) => [
    ...(style.sheet?.cssRules ?? []),
  ]) as CSSStyleRule[];
  const rule = rules.find(
    ({ selectorText, style }) =>
      style.content && element.matches(selectorText.replace("::after", "")),
  );
  return rule?.style.content.replaceAll('"', "");
}

async function loadContentScript() {
  const ctx = new ContentScriptContext("content", content);
  await content.main(ctx);
  return ctx;
}

// Storage watchers run after the write resolves.
const settled = () => new Promise((resolve) => setTimeout(resolve, 0));

beforeEach(() => {
  fakeBrowser.reset();
  document.head.innerHTML = "";
  document.body.innerHTML = "";
});

describe("content script", () => {
  it.each([
    { stored: undefined, styles: 1 },
    { stored: false, styles: 0 },
  ])(
    "injects $styles badge style(s) when the stored setting is $stored",
    async ({ stored, styles }) => {
      if (stored !== undefined) await showShortcuts.setValue(stored);

      await loadContentScript();

      expect(badgeStyles()).toHaveLength(styles);
    },
  );

  it("puts each repository tab's shortcut on its label", async () => {
    const tab = (item: string) =>
      `<a data-tab-item="${item}"><span data-component="text">${item}</span></a>`;
    document.body.innerHTML = `
      <nav aria-label="Repository">
        ${["code", "pull-requests", "insights"].map(tab).join("")}
      </nav>
      <nav aria-label="Other">${tab("code")}</nav>`;

    await loadContentScript();

    const labels = [...document.querySelectorAll('[data-component="text"]')];
    expect(labels.map(badgeFor)).toEqual(["g c", "g p", undefined, undefined]);
  });

  it("removes the style when the setting turns off and restores it when it turns on", async () => {
    await loadContentScript();

    await showShortcuts.setValue(false);
    await settled();
    expect(badgeStyles()).toHaveLength(0);

    await showShortcuts.setValue(true);
    await settled();
    expect(badgeStyles()).toHaveLength(1);
  });

  it("keeps one style when the setting is switched on repeatedly", async () => {
    await loadContentScript();

    await showShortcuts.setValue(false);
    await showShortcuts.setValue(true);
    await showShortcuts.setValue(true);
    await settled();

    expect(badgeStyles()).toHaveLength(1);
  });

  it("leaves the page's own styles alone", async () => {
    const pageStyle = document.createElement("style");
    pageStyle.textContent = "body { margin: 0 }";
    document.head.prepend(pageStyle);
    await loadContentScript();

    await showShortcuts.setValue(false);
    await settled();

    expect(document.head.contains(pageStyle)).toBe(true);
  });

  it("stops following the setting once the page's script is invalidated", async () => {
    const ctx = await loadContentScript();
    await showShortcuts.setValue(false);
    await settled();
    ctx.notifyInvalidated();

    await showShortcuts.setValue(true);
    await settled();

    expect(badgeStyles()).toHaveLength(0);
  });

  it("follows the popup checkbox", async () => {
    document.body.innerHTML = '<input type="checkbox" id="show-shortcuts" />';
    await loadContentScript();
    await import("../entrypoints/popup/main");
    const checkbox =
      document.querySelector<HTMLInputElement>("#show-shortcuts");

    expect(checkbox?.checked).toBe(true);
    checkbox?.click();
    await settled();

    expect(badgeStyles()).toHaveLength(0);
  });
});
