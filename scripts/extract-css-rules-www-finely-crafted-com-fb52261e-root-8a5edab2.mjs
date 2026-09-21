// Usage: node <this> <out-name> <class-token> [<class-token> ...]
// Dumps every source CSS rule (with its @media wrapper) whose selector contains a token.
import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = join(
  dirname(fileURLToPath(import.meta.url)),
  "../docs/research/www-finely-crafted-com-fb52261e/root-8a5edab2",
);
const [outName, ...tokens] = process.argv.slice(2);

function walk(css, media, out) {
  let i = 0;
  while (i < css.length) {
    const open = css.indexOf("{", i);
    if (open === -1) break;
    const head = css.slice(i, open).trim();
    let depth = 1;
    let j = open + 1;
    while (depth && j < css.length) {
      if (css[j] === "{") depth++;
      else if (css[j] === "}") depth--;
      j++;
    }
    const body = css.slice(open + 1, j - 1);
    if (head.startsWith("@media") || head.startsWith("@supports")) walk(body, head, out);
    else if (head.startsWith("@keyframes") || head.startsWith("@-webkit")) {
      if (tokens.some((t) => head.includes(t))) out.push(`${head}{${body}}`);
    } else if (tokens.some((t) => head.includes(t))) {
      const decl = body.replace(/-webkit-[^;]+;|-ms-[^;]+;/g, "");
      out.push(media ? `${media} { ${head}{${decl}} }` : `${head}{${decl}}`);
    }
    i = j;
  }
}

const out = [];
for (const f of ["app.css", "0.css", "vendors.css"]) {
  const css = await readFile(join(dir, "source-css", f), "utf8");
  const rules = [];
  walk(css, "", rules);
  if (rules.length) out.push(`/* ${f} */`, ...rules);
}
await writeFile(join(dir, "source-css", `${outName}.css`), out.join("\n") + "\n");
console.log(`${out.length} lines -> source-css/${outName}.css`);
