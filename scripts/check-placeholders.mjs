// Lists every placeholder still in the built site: [BRACKETED TEXT] waiting to
// be written, and empty screenshot areas. Run it with: npm run check:content
// It exits with an error while any remain, so it can guard a deploy later.
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
// Capital letters in square brackets, e.g. [YOUR ROLE]. Needs two letters in a row,
// so numbers such as "[1]" are not reported.
const textPlaceholder = /\[(?=[^\]]*[A-Z]{2})[A-Z0-9 ,.:'’/–-]{4,}\]/g;
const emptyScreenshot = /data-placeholder="screenshot"/g;

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) return htmlFiles(path);
      return entry.name.endsWith('.html') ? [path] : [];
    }),
  );
  return nested.flat();
}

let files;
try {
  files = await htmlFiles(dist);
} catch {
  console.error('No dist/ folder. Run "npm run build" first.');
  process.exit(2);
}

let total = 0;
for (const file of files.sort()) {
  const html = await readFile(file, 'utf8');
  // Look only at the text people read, not at tags, styles or scripts.
  const visible = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]*>/g, ' ');
  const texts = [...new Set(visible.match(textPlaceholder) ?? [])];
  const screenshots = (html.match(emptyScreenshot) ?? []).length;
  if (texts.length === 0 && screenshots === 0) continue;

  total += texts.length + screenshots;
  console.log(`\n/${relative(dist, file)}`);
  for (const text of texts) console.log(`  text        ${text}`);
  if (screenshots > 0) console.log(`  screenshots ${screenshots} empty`);
}

if (total > 0) {
  console.log(`\n${total} placeholder(s) left to fill in.`);
  process.exit(1);
}
console.log('No placeholders left.');
