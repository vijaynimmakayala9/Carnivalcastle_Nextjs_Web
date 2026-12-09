import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
test("page component default imports have default exports", () => {
  for (const file of walk("src/app").filter((f) => f.endsWith("/page.jsx"))) {
    const source = readFileSync(file, "utf8");
    for (const m of source.matchAll(
      /import\s+(\w+)\s+from\s+['"]@\/components\/([^'"]+)['"]/g,
    )) {
      const target = readFileSync("src/components/" + m[2] + ".jsx", "utf8");
      assert.match(target, /export\s+default\b/, file + " -> " + m[2]);
    }
  }
});
test("Gallery and FAQs have one page declaration each", () => {
  for (const name of ["Gallery", "FAQs"]) {
    const source = readFileSync(`src/components/${name}/${name}.jsx`, "utf8");
    assert.equal(
      [
        ...source.matchAll(
          new RegExp("\\bfunction\\s+" + name + "\\s*\\(", "g"),
        ),
      ].length,
      1,
    );
    assert.match(source, new RegExp("export default function " + name + "\\("));
  }
});
