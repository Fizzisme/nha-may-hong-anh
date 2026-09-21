import { mkdir, readFile, writeFile, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = join(
  root,
  "docs/research/www-finely-crafted-com-fb52261e/root-8a5edab2/asset-manifest.json",
);
const outDir = join(root, "public/sites/www-finely-crafted-com-fb52261e/root-8a5edab2");

const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const urls = [...new Set(Object.values(manifest.byType).flat())].filter((u) =>
  u.startsWith(manifest.base),
);

// Strip the versioned prefix and the "static/" segment; drop hashes from font names.
function localPath(url) {
  let rel = new URL(url).pathname.replace(new URL(manifest.base).pathname + "/", "");
  rel = rel.replace(/^static\//, "");
  rel = rel.replace(/^font\/(.+?)\.[0-9a-f]{7}\.(woff2?)$/, "fonts/$1.$2");
  return join(outDir, rel);
}

async function exists(p) {
  try {
    return (await stat(p)).size > 0;
  } catch {
    return false;
  }
}

async function download(url) {
  const dest = localPath(url);
  if (await exists(dest)) return { url, status: "skip" };
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, Buffer.from(await res.arrayBuffer()));
  return { url, status: "ok" };
}

const results = { ok: 0, skip: 0, failed: [] };
for (let i = 0; i < urls.length; i += 4) {
  const batch = await Promise.allSettled(urls.slice(i, i + 4).map(download));
  for (const r of batch) {
    if (r.status === "fulfilled") results[r.value.status]++;
    else results.failed.push(r.reason.message);
  }
}
console.log(JSON.stringify(results, null, 2));
if (results.failed.length) process.exitCode = 1;
