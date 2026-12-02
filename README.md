# @lunizunie/dedent

Tagged template literal that strips common indentation, trims leading/trailing blank lines and trailing whitespace, and re-indents multi-line interpolations to match their position.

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

For ES modules:

```js
import dedent from "@lunizunie/dedent";

const list = dedent`
    - one
    - two
`;
```

`out` is:

```
items:
  - one
  - two
```

## License

MIT
