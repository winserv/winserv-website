// Writes one redirect page per entry of src/i18n/redirects.mjs into dist/ (run by `npm run
// build`, after astro). No script: a meta refresh, the canonical target and a plain link.
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { REDIRECTS, stubFile } from '../src/i18n/redirects.mjs';
import { ORIGIN, LANG } from '../src/i18n/routes.mjs';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const [from, to] of Object.entries(REDIRECTS)) {
  const locale = from.startsWith('/en/') ? 'en' : from.startsWith('/es/') ? 'es' : 'pt-br';
  const html = `<!doctype html>
<html lang="${LANG[locale].html}">
<head>
<meta charset="utf-8">
<title>WINSERV</title>
<link rel="canonical" href="${esc(ORIGIN + to.split('#')[0])}">
<meta http-equiv="refresh" content="0; url=${esc(to)}">
</head>
<body><p><a href="${esc(to)}">${esc(ORIGIN + to)}</a></p></body>
</html>
`;
  const out = join(DIST, stubFile(from));
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, html);
}
console.log(`redirect stubs: ${Object.keys(REDIRECTS).length}`);
