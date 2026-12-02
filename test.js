const test = require("node:test");
const assert = require("node:assert");
const dedent = require("./index.js");

test("strips common indentation and surrounding blank lines", () => {
    const ret = dedent`
        a
          b
        c
    `;
    assert.strictEqual(ret, "a\n  b\nc");
});

test("aligns multi-line interpolations", () => {
    const inner = "x\ny";
    const ret = dedent`
        - ${inner}
    `;
    assert.strictEqual(ret, "- x\n  y");
});

test("handles empty and whitespace-only input", () => {
    assert.strictEqual(dedent``, "");
    assert.strictEqual(dedent`

    `, "");
});

test("supports package imports from CommonJS and ESM", async () => {
    const cjs = require("@lunizunie/dedent");
    const esm = await import("@lunizunie/dedent");

    assert.strictEqual(cjs`  commonjs`, "commonjs");
    assert.strictEqual(esm.default`  esm`, "esm");
});