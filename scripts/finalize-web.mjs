import { readFile, writeFile } from 'node:fs/promises';

const file = new URL('../dist/index.html', import.meta.url);
let html = await readFile(file, 'utf8');

if (!html.includes('<html lang="de">')) {
  html = html.replace(/<html lang="[^"]*">/, '<html lang="de">');
}
if (!html.includes('name="description"')) {
  html = html.replace('</title>', '</title>\n    <meta name="description" content="UNO No Mercy Spielstand: Punkte werten, Spieler verwalten, Partien archivieren und Regeln nachschlagen. Kostenlos im Browser." />');
}
if (!html.includes('name="theme-color"')) {
  html = html.replace('</head>', '    <meta name="theme-color" content="#080B12" />\n    <meta name="color-scheme" content="dark" />\n  </head>');
}

if (!html.includes('property="og:title"')) {
  html = html.replace('</head>', '    <meta property="og:title" content="UNO NO MERCY – CRANKLIXX" />\n    <meta property="og:description" content="Punkte werten, Spieler verwalten und den Spielverlauf von UNO No Mercy verfolgen." />\n    <meta property="og:type" content="website" />\n    <link rel="canonical" href="https://cranklixx-del.github.io/uno-no-mercy/" />\n  </head>');
}

if (!html.includes('rel="canonical"')) {
  html = html.replace('</head>', '    <link rel="canonical" href="https://cranklixx-del.github.io/uno-no-mercy/" />\\n  </head>');
}

await writeFile(file, html, 'utf8');
console.log('Web-Metadaten optimiert: Sprache de, Beschreibung und Theme-Farbe gesetzt.');

