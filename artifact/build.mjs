// Bouwt de Claude-artifactversie als één HTML-pagina, met normen, voedingsdatabase en rekenregels ingebakken.
// Gebruik: node artifact/build.mjs <uitvoerpad>
import { readFileSync, writeFileSync } from 'node:fs';
const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const bundle = ['guidelines.js', 'foods.js', 'match.js', 'nutrients.js', 'logic.js']
  .map((f) => read(f).replace(/^import .*$/gm, '').replace(/^export /gm, '')).join('\n')
  .replace(/<\/script/gi, '<\\/script');
const tpl = readFileSync(new URL('./template.html', import.meta.url), 'utf8');
const page = tpl.replace('/*BUNDLE*/', () => bundle);
const cut = page.indexOf('<!--BODY-->');
writeFileSync(process.argv[2] || 'kindervoeding.html', `<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${page.slice(0, cut)}<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}</style>
</head>
<body>
${page.slice(cut)}
</body>
</html>
`);
