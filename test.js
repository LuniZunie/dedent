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

test("dedents direct string input", () => {
    assert.strictEqual(dedent("\n    a  \n      b\n\n    c \n"), "a\n  b\n\nc");
    assert.strictEqual(dedent(""), "");
    assert.strictEqual(dedent(" \n\t "), "");
    assert.strictEqual(dedent("  single line  "), "single line");
});

test("supports package imports from CommonJS and ESM", async () => {
    const cjs = require("@lunizunie/dedent");
    const esm = await import("@lunizunie/dedent");

    assert.strictEqual(cjs`  commonjs`, "commonjs");
    assert.strictEqual(esm.default`  esm`, "esm");
    assert.strictEqual(cjs("\n  commonjs\n    string\n"), "commonjs\n  string");
    assert.strictEqual(esm.default("\n  esm\n    string\n"), "esm\n  string");
});