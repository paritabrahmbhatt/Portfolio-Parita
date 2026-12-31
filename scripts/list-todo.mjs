// npm run todo: lists every [VERIFY / ADD] still in the content files.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = 'src/content';
let total = 0;
for (const file of readdirSync(root, { recursive: true }).filter((f) => /\.(ya?ml|md)$/.test(f)).sort()) {
  readFileSync(join(root, file), 'utf8').split('\n').forEach((line, i) => {
    if (!line.trimStart().startsWith('#') && line.includes('[VERIFY')) {
      total++;
      console.log(`${root}/${file}:${i + 1}  ${line.trim()}`);
    }
  });
}
console.log(`\n${total} items to fill in.`);
