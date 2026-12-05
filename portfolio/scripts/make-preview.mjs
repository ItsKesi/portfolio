import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
let html = await readFile(path.join(dist, 'index.html'), 'utf8');
const script = html.match(/<script[^>]*src="([^"]+)"[^>]*><\/script>/);
const style = html.match(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/);
if (!script || !style) throw new Error('Build the site before creating the preview.');
const sculpture = await readFile(path.join(dist, 'assets/sculpture.webp'));
const imageUrl = `data:image/webp;base64,${sculpture.toString('base64')}`;
const favicon = await readFile(path.join(dist, 'favicon.svg'));
const javascript = (await readFile(path.join(dist, script[1]), 'utf8'))
  .replaceAll('./assets/sculpture.webp', imageUrl)
  .replaceAll('</script', '<\\/script');
const css = await readFile(path.join(dist, style[1]), 'utf8');
html = html.replace(script[0], () => `<script type="module">${javascript}</script>`)
  .replace(style[0], () => `<style>${css}</style>`)
  .replaceAll('./assets/sculpture.webp', imageUrl)
  .replaceAll('./favicon.svg', `data:image/svg+xml;base64,${favicon.toString('base64')}`);
await writeFile(path.join(root, 'preview.html'), html);
console.log('Created preview.html — open directly in a browser.');
