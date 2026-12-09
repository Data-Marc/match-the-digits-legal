// Compatibility pages only; canonical legal content is hosted by Primisia.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";
const root = process.argv[2] && resolve(process.argv[2]);
if (!root) throw new Error("Provide the existing legacy legal repository directory");
const languages = {
  "": "en",
  fr: "fr",
  de: "de",
  es: "es",
  it: "it",
  "pt-br": "pt-BR",
  ro: "ro",
  ru: "ru",
  ja: "ja",
  ko: "ko",
  "zh-hans": "zh-Hans",
  vi: "vi",
  th: "th",
};
for (const [dir, lang] of Object.entries(languages)) {
  mkdirSync(join(root, dir), { recursive: true });
  for (const file of [
    "index.html",
    "privacy-policy.html",
    "terms-of-service.html",
    "support.html",
  ]) {
    const target = `https://primisia.com/digit-duo/legal/${dir ? dir + "/" : ""}${file}`;
    const script = dir ? "../redirect.mjs" : "./redirect.mjs";
    writeFileSync(
      join(root, dir, file),
      `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Digit Duo — Primisia</title><meta name="robots" content="noindex,follow"><meta name="referrer" content="no-referrer">
<link rel="canonical" href="${target}"><script type="module" src="${script}"></script>
</head><body><main><h1>Digit Duo</h1><p><a id="destination" href="${target}">Primisia — Digit Duo</a></p></main></body></html>\n`,
    );
  }
}
writeFileSync(
  join(root, "redirect.mjs"),
  `// The allowlisted destination is authored in each static page, never supplied by a query parameter.
const link = document.getElementById('destination');
const target = new URL(link.href);
if (target.origin === 'https://primisia.com' && target.pathname.startsWith('/digit-duo/legal/')) {
  target.search = location.search;
  target.hash = location.hash;
  link.href = target.href;
  location.replace(target.href);
}
`,
);
console.log("52 compatibility pages generated; no canonical document remains hosted here.");
