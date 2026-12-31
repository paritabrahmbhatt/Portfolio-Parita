// Runs after every live build. Stops the deploy if a marker leaked or a local link is broken.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const base = '/Portfolio-Parita';
const pages = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'));
const problems = [];

for (const page of pages) {
  const html = readFileSync(join(dist, page), 'utf8');
  if (/\[VERIFY/i.test(html)) problems.push(`${page}: a [VERIFY / ADD] marker would be public`);
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    if (!url.startsWith(base)) {
      problems.push(`${page}: ${url} does not start with ${base}`);
      continue;
    }
    let target = join(dist, decodeURIComponent(url.slice(base.length)));
    if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
    if (!existsSync(target)) problems.push(`${page}: ${url} does not exist`);
  }
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
    if (!html.includes(`id="${id}"`)) problems.push(`${page}: #${id} has no target`);
  }
}

if (problems.length) {
  console.error('Build check failed:\n- ' + [...new Set(problems)].join('\n- '));
  process.exit(1);
}
console.log(`Build check passed: ${pages.length} pages, no markers, no broken local links.`);
