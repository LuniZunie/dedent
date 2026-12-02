# @lunizunie/dedent

Strip common indentation from a string or tagged template, trim leading/trailing blank lines and trailing whitespace, and re-indent multi-line interpolations to match their position.

## Install

```sh
npm install @lunizunie/dedent
```

## Usage

```js
const dedent = require("@lunizunie/dedent");

const list = dedent`
    - one
    - two
`;

const out = dedent`
    items:
      ${list}
`;
```

`out` is:

```
items:
  - one
  - two
```

You can also pass a string directly:

```js
const out = dedent("\n    one\n      two\n");
```

This returns `"one\n  two"`. Interpolations are aligned only when using a tagged template.

For ES modules:

```js
import dedent from "@lunizunie/dedent";

const list = dedent`
    - one
    - two
`;
```

## License

MIT
