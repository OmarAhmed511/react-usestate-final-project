// Builds standalone/index.html: one self-contained file (React + CSS inlined)
// that opens by double-clicking, on any device, with no server and no install.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const assets = join(dist, 'assets');

let html = readFileSync(join(dist, 'index.html'), 'utf8');
const files = readdirSync(assets);
const cssFile = files.find((file) => file.endsWith('.css'));
const jsFile = files.find((file) => file.endsWith('.js'));

if (!cssFile || !jsFile) {
  throw new Error('Run "npm run build" first: dist/assets is missing CSS or JS.');
}

const css = readFileSync(join(assets, cssFile), 'utf8');
const js = readFileSync(join(assets, jsFile), 'utf8').replaceAll('</script', '<\\/script');

html = html
  .replace(/<link[^>]*rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`)
  .replace(/<script[^>]*src="[^"]*"[^>]*><\/script>/, () => `<script type="module">${js}</script>`)
  .replace(/\s*<link[^>]*rel="manifest"[^>]*>/, '')
  .replace(/\s*<link[^>]*rel="icon"[^>]*>/, '');

mkdirSync(join(root, 'standalone'), { recursive: true });
writeFileSync(join(root, 'standalone', 'index.html'), html);
console.log('standalone/index.html created:', Math.round(html.length / 1024), 'KB');
