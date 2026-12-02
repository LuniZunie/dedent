const isWhitespace = (function (ch) {
    return ch === 32 ||
        (ch > 8 && ch < 14) ||
        (
            ch > 159 &&
            (
                ch === 160 ||
                ch === 5760 ||
                (ch > 8191 && ch < 8203) ||
                ch === 8232 ||
                ch === 8233 ||
                ch === 8239 ||
                ch === 8287 ||
                ch === 12_288 ||
                ch === 65_279
            )
        );
});

const dedent = (function (strs) {
    if (strs == null) throw new TypeError("dedent requires a string or template string array");

    let raw;
    if (typeof strs === "string") raw = strs;
    else if (Array.isArray(strs)) {
        if (strs.length === 0) throw new RangeError("template string array cannot be empty");

        raw = String(strs[0]) ?? "";
        for (let i = 1, n = arguments.length; i < n; i++) {
            const value = arguments[i];
            const str = typeof value === "string" ? value : String(value ?? "");

            if (str.indexOf("\n") < 0) raw += str;
            else {
                const lastNewline = raw.lastIndexOf("\n");
                const tail = raw.slice(lastNewline + 1);
                let pad = tail;

                for (let i2 = 0, n2 = tail.length; i2 < n2; i2++) {
                    const code = tail.charCodeAt(i2);
                    if (isWhitespace(code)) continue;
                    pad = tail.slice(0, i2);
                    for (; i2 < n2; i2++) {
                        const tailCode = tail.charCodeAt(i2);
                        pad += isWhitespace(tailCode) ? tail[i2] : " ";
                    }
                    break;
                }

                raw += pad ? str.replaceAll("\n", `\n${pad}`) : str;
            }

            if (i < strs.length) raw += String(strs[i]) ?? "";
        }
    } else throw new TypeError("dedent requires a string or template string array");

    const n = raw.length;
    if (n === 0) return "";

    let first = 0;
    while (first < n && isWhitespace(raw.charCodeAt(first))) first++;
    if (first === n) return "";

    let last = n - 1;
    while (last >= 0 && isWhitespace(raw.charCodeAt(last))) last--;
    if (last < 0) return "";

    const lineStart = raw.lastIndexOf("\n", first) + 1;
    let indent = first - lineStart, i = raw.indexOf("\n", first);
    while (indent && i >= 0 && i < last) {
        let next = i + 1, start = next;
        while (next < n) {
            const ch = raw.charCodeAt(next);
            if (ch === 10) start = next + 1;
            else if (!isWhitespace(ch)) break;
            next++;
        }
        if (next - start < indent) indent = next - start;
        i = raw.indexOf("\n", next);
    }

    const end = last + 1;
    let ret = "", pos = lineStart;
    for (;;) {
        let lineEnd = raw.indexOf("\n", pos);
        if (lineEnd < 0 || lineEnd > end) lineEnd = end;
        let trimmedEnd = lineEnd;
        while (trimmedEnd > pos && isWhitespace(raw.charCodeAt(trimmedEnd - 1))) trimmedEnd--;
        ret += trimmedEnd > pos + indent ? raw.slice(pos + indent, trimmedEnd) : "";
        if (lineEnd === end) break;
        ret += "\n";
        pos = lineEnd + 1;
    }

    return ret;
});

module.exports = dedent;
Object.defineProperties(dedent, {
    __esModule: { value: true },
    default: { value: dedent, enumerable: true }
});