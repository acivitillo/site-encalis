import * as fs from 'node:fs/promises';
import {resolve, join} from 'node:path';

export async function tableSawWrapper({dir}) {
  const outputDir = resolve(dir.output);
  const breakpoint = '(max-width: 41.875em)';

  const files = await readDirRecursive(outputDir);

  await Promise.all(
    files
      .filter(f => f.endsWith('.html'))
      .map(async file => {
        let content = await fs.readFile(file, 'utf8');

        // Tables marked data-no-tablesaw (e.g. the landing page matrix) keep their own horizontal scroll.
        content = content.replace(/<table(?=[\s>])[^>]*>[\s\S]*?<\/table>/g, table =>
          table.slice(0, table.indexOf('>')).includes('data-no-tablesaw')
            ? table
            : `<table-saw breakpoint="${breakpoint}">${table}</table-saw>\n<is-land on:idle on:media="${breakpoint}" import="/assets/components/table-saw.js"></is-land>`
        );

        await fs.writeFile(file, content, 'utf8');
      })
  );
}

async function readDirRecursive(dir) {
  const entries = await fs.readdir(dir, {withFileTypes: true});
  const files = await Promise.all(
    entries.map(entry => {
      const res = join(dir, entry.name);
      return entry.isDirectory() ? readDirRecursive(res) : res;
    })
  );
  return files.flat();
}
