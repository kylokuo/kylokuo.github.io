import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = new URL('../dist/', import.meta.url);
// fileURLToPath preserves spaces and non-ASCII workspace paths on Windows.
const output = fileURLToPath(root);
async function makePortable(folder) {
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const file = join(folder, entry.name);
    if (entry.isDirectory()) await makePortable(file);
    else if (entry.name.endsWith('.html')) {
      const dir = relative(output, dirname(file));
      const depth = dir ? dir.split(sep).length : 0;
      const prefix = depth ? '../'.repeat(depth) : './';
      const html = await readFile(file, 'utf8');
      await writeFile(file, html.replace(/(href|src)="\/assets\//g, `$1="${prefix}assets/`));
    }
  }
}
await makePortable(output);
