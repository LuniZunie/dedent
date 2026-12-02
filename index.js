const isWhitespace = (ch) =>
    ch === 32 ||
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
module.exports = (function (strs) {
    let raw;
    if (typeof strs === "string") raw = strs;
    else {
        raw = strs[0];
        for (let i = 1, n = arguments.length; i < n; i++) {
            const value = arguments[i], str = typeof value === "string" ? value : String(value);
            if (str.indexOf("\n") < 0) raw += str;
            else {
                const tail = raw.slice(raw.lastIndexOf("\n") + 1);
                let pad = tail;
                for (let i2 = 0, n2 = tail.length; i2 < n2; i2++) {
                    if (isWhitespace(tail.charCodeAt(i2))) continue;
                    pad = tail.slice(0, i2);
                    for (; i2 < n2; i2++)
                        pad += isWhitespace(tail.charCodeAt(i2)) ? tail[i2] : " ";
                }
                raw += pad ? str.replaceAll("\n", `\n${pad}`) : str;
            }
            raw += strs[i];
        }
    }

    const n = raw.length;
    let first = 0;
    while (first < n && isWhitespace(raw.charCodeAt(first))) first++;
    if (first === n) return "";

    let last = n - 1;
    while (isWhitespace(raw.charCodeAt(last))) last--;

    const lineStart = raw.lastIndexOf("\n", first) + 1;
    let indent = first - lineStart, i = raw.indexOf("\n", first);
    while (indent && i >= 0 && i < last) {
        let next = i + 1, start = next;
        for (;; next++) {
            const ch = raw.charCodeAt(next);
            if (ch === 10) start = next + 1;
            else if (!isWhitespace(ch)) break;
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