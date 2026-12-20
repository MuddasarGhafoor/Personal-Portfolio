/* Makes app/icons: one small stylesheet and font files with only the icons this site uses.
   The full icon fonts are over 1 MB.

   After using a new icon (fas / far / fab fa-..., or devicon-...), run:  pnpm icons
   "pnpm build" runs this with --check, and stops if an icon is missing. */

import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const FONT_AWESOME = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0';
const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0';
const OUT = 'app/icons';

const families = {
  fas: { family: 'Font Awesome 6 Free', weight: 900, file: 'solid', source: 'fa-solid-900' },
  far: { family: 'Font Awesome 6 Free', weight: 400, file: 'regular', source: 'fa-regular-400' },
  fab: { family: 'Font Awesome 6 Brands', weight: 400, file: 'brands', source: 'fa-brands-400' },
};

/* every icon has to be written out in full in the code, e.g. 'fas fa-user' */
async function findUsedIcons() {
  const used = { fas: new Set(), far: new Set(), fab: new Set(), devicon: new Set() };

  for (const folder of ['app', 'components', 'content']) {
    for (const file of await readdir(folder, { recursive: true })) {
      if (!/\.tsx?$/.test(file)) continue;
      const code = await readFile(join(folder, file), 'utf8');
      for (const [, style, name] of code.matchAll(/\b(fas|far|fab) fa-([a-z0-9-]+)/g)) used[style].add(name);
      for (const [, name] of code.matchAll(/\bdevicon-([a-z0-9-]+)/g)) used.devicon.add(name);
    }
  }

  return Object.fromEntries(Object.entries(used).map(([style, names]) => [style, [...names].sort()]));
}

const selector = (style, name) => (style === 'devicon' ? `.devicon-${name}::before` : `.${style}.fa-${name}::before`);

async function download(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} for ${url}`);
  return Buffer.from(await response.arrayBuffer());
}

/* reads the character and, for logos, the colour of each icon from the original stylesheet */
function readIcons(css, prefix) {
  const characters = new Map();
  const colors = new Map();

  for (const [, selectors, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const content = body.match(/content:\s*"(?:\\([0-9a-f]+)|([^"\\]))"/i);
    const color = body.match(/(?:^|;)\s*color:\s*([^;]+)/);

    for (const part of selectors.split(',')) {
      const [, name, rest] = part.trim().match(new RegExp(`^\\.${prefix}-([a-z0-9-]+)(.*)$`)) ?? [];
      if (content && /^::?before$/.test(rest)) characters.set(name, content[1] ? String.fromCodePoint(parseInt(content[1], 16)) : content[2]);
      if (color && rest === '.colored') colors.set(name, color[1].trim());
    }
  }

  return { characters, colors };
}

const used = await findUsedIcons();

if (process.argv.includes('--check')) {
  const css = await readFile(join(OUT, 'icons.css'), 'utf8');
  const missing = Object.entries(used).flatMap(([style, names]) =>
    names.map(name => selector(style, name)).filter(icon => !css.includes(`${icon} {`))
  );

  if (missing.length) {
    console.error(`These icons are not in ${OUT} yet. Run "pnpm icons":\n  ${missing.join('\n  ')}`);
    process.exit(1);
  }
} else {
  const { default: subsetFont } = await import('subset-font');
  const [faCss, deviconCss] = (
    await Promise.all([download(`${FONT_AWESOME}/css/all.min.css`), download(`${DEVICON}/devicon.min.css`)])
  ).map(String);
  const fontAwesome = readIcons(faCss, 'fa');
  const devicon = readIcons(deviconCss, 'devicon');

  const sets = [
    ...Object.entries(families).map(([style, set]) => ({ ...set, style, icons: fontAwesome, url: `${FONT_AWESOME}/webfonts/${set.source}.woff2` })),
    { style: 'devicon', family: 'devicon', weight: 400, file: 'devicon', icons: devicon, url: `${DEVICON}/fonts/devicon.ttf` },
  ].filter(({ style }) => used[style].length);

  const code = character => `\\${character.codePointAt(0).toString(16)}`;

  let css = `/* Made by scripts/icons.mjs, do not change by hand.
   Font Awesome Free 6.5.0 by Fonticons, https://fontawesome.com (icons CC BY 4.0, fonts SIL OFL 1.1)
   Devicon 2.18.0, https://devicon.dev (MIT) */

.fas,
.far,
.fab,
[class*='devicon-'] {
  display: inline-block;
  font-style: normal;
  font-variant: normal;
  line-height: 1;
  text-rendering: auto;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
`;

  await mkdir(OUT, { recursive: true });

  for (const { style, family, weight, file, icons, url } of sets) {
    const names = used[style];
    const unknown = names.filter(name => !icons.characters.has(name));
    if (unknown.length) throw new Error(`No such ${style} icon: ${unknown.join(', ')}`);

    const text = names.map(name => icons.characters.get(name)).join('');
    const font = await subsetFont(await download(url), text, { targetFormat: 'woff2' });
    await writeFile(join(OUT, `${file}.woff2`), font);

    css += `
@font-face {
  font-family: '${family}';
  font-style: normal;
  font-weight: ${weight};
  font-display: block;
  src: url('./${file}.woff2') format('woff2');
}

${style === 'devicon' ? "[class*='devicon-']" : `.${style}`} {
  font-family: '${family}';
  font-weight: ${weight};
}

${names.map(name => `${selector(style, name)} { content: '${code(icons.characters.get(name))}'; }`).join('\n')}
`;

    const colored = names.filter(name => icons.colors.has(name));
    if (colored.length) css += `\n${colored.map(name => `.devicon-${name}.colored { color: ${icons.colors.get(name)}; }`).join('\n')}\n`;

    console.log(`${file}: ${names.length} icons, ${(font.length / 1024).toFixed(1)} KB`);
  }

  await writeFile(join(OUT, 'icons.css'), css);
}
