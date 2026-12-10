import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const themesDirectory = new URL("../themes/", import.meta.url);

const flavors = [
  { id: "latte", name: "Latte", appearance: "light" },
  { id: "frappe", name: "Frappé", appearance: "dark" },
  { id: "macchiato", name: "Macchiato", appearance: "dark" },
  { id: "mocha", name: "Mocha", appearance: "dark" },
];

const accents = [
  ["rosewater", "Rosewater"],
  ["flamingo", "Flamingo"],
  ["pink", "Pink"],
  ["mauve", "Mauve"],
  ["red", "Red"],
  ["maroon", "Maroon"],
  ["peach", "Peach"],
  ["yellow", "Yellow"],
  ["green", "Green"],
  ["teal", "Teal"],
  ["sky", "Sky"],
  ["sapphire", "Sapphire"],
  ["blue", "Blue"],
  ["lavender", "Lavender"],
];

const expectedColorKeys = [
  "canvas",
  "chrome",
  "toolbar",
  "toolbarForeground",
  "toolbarBorder",
  "toolbarControl",
  "toolbarControlForeground",
  "toolbarControlHover",
  "surface",
  "surfaceRaised",
  "surfaceOverlay",
  "text",
  "textMuted",
  "border",
  "input",
  "focus",
  "accent",
  "accentForeground",
  "secondary",
  "secondaryForeground",
  "muted",
  "mutedForeground",
  "placeholder",
  "secondaryLabel",
  "iconMuted",
  "error",
  "errorForeground",
  "errorSurface",
  "warning",
  "warningForeground",
  "warningSurface",
  "update",
  "updateForeground",
  "updateSurface",
  "accentSurface",
  "accentSurfaceForeground",
  "messageSurface",
  "messageForeground",
  "messageAction",
  "messageActionForeground",
  "messageActionHover",
  "codeBackground",
  "codeForeground",
  "searchMatchBackground",
  "searchMatchForeground",
  "searchMatchActiveBackground",
  "searchMatchActiveForeground",
  "sidebar",
  "sidebarForeground",
  "sidebarMutedForeground",
  "sidebarControlSurface",
  "sidebarRowHover",
  "sidebarRowActive",
  "sidebarRowSelected",
  "sidebarBorder",
  "terminalBackground",
  "terminalForeground",
  "terminalCursor",
  "terminalSelection",
  "terminalScrollbar",
  "terminalScrollbarHover",
];

const textPairs = [
  ["text", "canvas"],
  ["textMuted", "canvas"],
  ["sidebarForeground", "sidebarRowSelected"],
  ["sidebarMutedForeground", "sidebar"],
  ["placeholder", "input"],
  ["secondaryForeground", "secondary"],
  ["mutedForeground", "muted"],
  ["toolbarControlForeground", "toolbarControlHover"],
  ["terminalForeground", "terminalSelection"],
  ["accentForeground", "accent"],
  ["accentSurfaceForeground", "accentSurface"],
  ["messageActionForeground", "messageAction"],
  ["messageActionForeground", "messageActionHover"],
  ["codeForeground", "codeBackground"],
  ["errorForeground", "errorSurface"],
  ["warningForeground", "warningSurface"],
  ["updateForeground", "updateSurface"],
  ["searchMatchForeground", "searchMatchBackground"],
  ["searchMatchActiveForeground", "searchMatchActiveBackground"],
];

function luminance(hex) {
  const [red, green, blue] = hex
    .slice(1)
    .match(/../g)
    .map((channel) => {
      const value = Number.parseInt(channel, 16) / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(first, second) {
  const a = luminance(first);
  const b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function loadTheme(flavorId, accentId) {
  const filename = `${flavorId}/catppuccin-${flavorId}-${accentId}.json`;
  return JSON.parse(readFileSync(new URL(filename, themesDirectory), "utf8"));
}

test("themes directory contains all 56 distinct T3 Code v1 themes", () => {
  const expectedFiles = new Set();
  const latteColors = new Map();
  const ids = new Set();

  for (const [accentId] of accents) {
    latteColors.set(accentId, loadTheme("latte", accentId).colors);
  }

  for (const flavor of flavors) {
    const accentHexes = new Set();
    for (const [accentId, accentName] of accents) {
      const id = `catppuccin-${flavor.id}-${accentId}`;
      expectedFiles.add(`${flavor.id}/${id}.json`);
      const theme = loadTheme(flavor.id, accentId);

      ids.add(theme.id);
      accentHexes.add(theme.colors.accent);

      assert.equal(theme.version, 1);
      assert.equal(theme.id, id);
      assert.equal(theme.name, `Catppuccin ${flavor.name} (${accentName})`);
      assert.equal(theme.appearance, flavor.appearance);
      assert.deepEqual(theme.collection, { id: "catppuccin", label: "Catppuccin" });
      assert.deepEqual(Object.keys(theme.colors), expectedColorKeys);
      assert.equal(Object.keys(theme.colors).length, 61);
      for (const color of Object.values(theme.colors)) {
        assert.match(color, /^#[0-9a-f]{6}$/, theme.id);
      }

      if (flavor.id === "latte") {
        assert.equal(theme.variants, undefined);
        assert.doesNotMatch(theme.css, /^:root\.dark/m);
      } else {
        assert.deepEqual(theme.variants, { light: latteColors.get(accentId) });
        assert.match(theme.css, /^:root\.dark/m);
      }
    }
    assert.equal(accentHexes.size, accents.length, flavor.id);
  }

  const actualFiles = new Set();
  const actualEntries = readdirSync(themesDirectory, { withFileTypes: true });
  for (const entry of actualEntries) {
    assert.ok(entry.isDirectory(), `unexpected file in themes/: ${entry.name}`);
    for (const file of readdirSync(new URL(`${entry.name}/`, themesDirectory))) {
      actualFiles.add(`${entry.name}/${file}`);
    }
  }
  assert.deepEqual(actualFiles, expectedFiles);
  assert.equal(ids.size, 56);
});

test("each generated theme keeps text, focus, icons, and interactive accents legible", () => {
  for (const flavor of flavors) {
    for (const [accentId] of accents) {
      const { id, colors, variants, css } = loadTheme(flavor.id, accentId);

      for (const [foreground, background] of textPairs) {
        assert.ok(
          contrast(colors[foreground], colors[background]) >= 4.5,
          `${id} ${foreground} on ${background}`,
        );
      }

      assert.ok(contrast(colors.focus, colors.input) >= 3, `${id} focus`);
      assert.ok(
        contrast(colors.terminalCursor, colors.terminalBackground) >= 3,
        `${id} cursor`,
      );
      assert.ok(contrast(colors.iconMuted, colors.canvas) >= 3, `${id} iconMuted on canvas`);
      assert.ok(
        contrast(colors.iconMuted, colors.surfaceRaised) >= 3,
        `${id} iconMuted on surfaceRaised`,
      );

      const interactions = [...css.matchAll(/--catppuccin-interaction: (#[0-9a-f]{6});/g)].map(
        (match) => match[1],
      );
      const sidebars = [
        ...css.matchAll(/--catppuccin-sidebar-interaction: (#[0-9a-f]{6});/g),
      ].map((match) => match[1]);

      assert.equal(interactions.length, flavor.appearance === "dark" ? 2 : 1, id);
      assert.equal(sidebars.length, flavor.appearance === "dark" ? 2 : 1, id);

      const activeInteraction = interactions.at(-1);
      const activeSidebar = sidebars.at(-1);
      for (const background of ["canvas", "chrome", "sidebar", "surfaceRaised", "surfaceOverlay"]) {
        assert.ok(
          contrast(activeInteraction, colors[background]) >= 4.5,
          `${id} interaction on ${background}`,
        );
      }
      for (const background of ["canvas", "chrome", "sidebar", "surfaceRaised", "sidebarRowSelected"]) {
        assert.ok(
          contrast(activeSidebar, colors[background]) >= 4.5,
          `${id} sidebar interaction on ${background}`,
        );
      }

      if (variants?.light) {
        const lightInteraction = interactions[0];
        const lightSidebar = sidebars[0];
        for (const background of ["canvas", "chrome", "sidebar", "surfaceRaised", "surfaceOverlay"]) {
          assert.ok(
            contrast(lightInteraction, variants.light[background]) >= 4.5,
            `${id} light interaction on ${background}`,
          );
        }
        assert.ok(
          contrast(lightSidebar, variants.light.sidebarRowSelected) >= 4.5,
          `${id} light selected sidebar row`,
        );
      }
    }
  }
});
