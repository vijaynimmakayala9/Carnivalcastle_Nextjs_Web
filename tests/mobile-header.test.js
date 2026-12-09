import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { festivalThemes } from "../src/data/festivalThemes.js";
const header = readFileSync("src/components/Global/Header.jsx", "utf8");
const layout = readFileSync("src/app/layout.jsx", "utf8");
test("desktop navigation follows the requested link order and retains original typography", () => {
  const links = header.split("const mainLinks = [")[1].split("];")[0];
  assert.deepEqual(
    [...links.matchAll(/\["([^"]+)",/g)].map((m) => m[1]),
    [
      "Home",
      "About Us",
      "Gallery",
      "Decorated Theatres",
      "Occasions",
      "Our Services",
      "Addons",
      "Packages",
      "Blogs",
      "FAQs",
      "Enquiry",
    ],
  );
  assert.equal([...header.matchAll(/text-\[13px\] font-semibold/g)].length, 2);
});
test("mobile bottom bar uses safe area and layout reserves its height", () => {
  assert.match(header, /aria-label="Mobile bottom navigation"/);
  assert.match(header, /h-\[76px\]/);
  assert.match(header, /pb-\[env\(safe-area-inset-bottom\)\]/);
  assert.match(layout, /pb-\[calc\(76px\+env\(safe-area-inset-bottom\)\)\]/);
  assert.match(
    layout,
    /bottom-\[calc\(88px\+env\(safe-area-inset-bottom\)\)\]/,
  );
});
test("drawer uses native modal, close handling and scroll lock cleanup", () => {
  assert.match(header, /dialog\.showModal\(\)/);
  assert.match(header, /<dialog\b/);
  assert.match(header, /onClose=/);
  assert.match(header, /classList\.remove\("overflow-hidden"\)/);
});
test("all twelve festival cards contain readable preview details and decorative swatches", () => {
  for (const theme of Object.values(festivalThemes)) {
    assert.ok(theme.previewDescription);
    assert.equal(theme.previewAccents.length, 3);
    assert.ok(theme.previewAccents.every((c) => c.startsWith("bg-")));
  }
  assert.match(header, /setPreview\(key\)/);
  assert.match(header, /setPreview\("auto"\)/);
});
