import { buildCard, svg } from '../svg.ts';
import { fonts } from '../theme.ts';

import type { Package } from '../model.ts';
import type { Markup } from '../svg.ts';
import type { Theme } from '../theme.ts';

type PackageRow = { name: string; note: string; };

const WIDTH = 1000;
const HEIGHT = 284;
const LISTED_PACKAGE_COUNT = 4;
const DISPLAY_NAME_MAX_LENGTH = 28;
const SCOPE_SEPARATOR = '__';

const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' });

export const formatPackageName = (name: string): string =>
{
  const separatorIndex = name.indexOf(SCOPE_SEPARATOR);
  const displayName = separatorIndex === -1
    ? name
    : `@${name.slice(0, separatorIndex)}/${name.slice(separatorIndex + SCOPE_SEPARATOR.length)}`;

  return displayName.length > DISPLAY_NAME_MAX_LENGTH
    ? `${displayName.slice(0, DISPLAY_NAME_MAX_LENGTH - 1)}…`
    : displayName;
};

const drawPackageList = (params: {
  x: number;
  heading: string;
  rows: PackageRow[];
  noteColor: string;
  theme: Theme;
}): Markup =>
{
  const rows = params.rows.map((row, rowIndex) =>
  {
    const y = 140 + rowIndex * 32;

    return svg`<text x="${params.x}" y="${y}" fill="${params.theme.ink}">${formatPackageName(row.name)}</text>
<text x="${params.x + 320}" y="${y}" text-anchor="end" fill="${params.noteColor}">${row.note}</text>`;
  });

  return svg`<text x="${params.x}" y="102" font-family="${fonts.sans}" font-size="16" fill="${params.theme.muted}">${params.heading}</text>
<g font-family="${fonts.mono}" font-size="16">${rows}</g>`;
};

const listBestScored = (packages: Package[]): PackageRow[] =>
{
  return packages
    .flatMap((pkg) => pkg.score === null ? [] : [{ name: pkg.name, score: pkg.score }])
    .toSorted((left, right) => right.score - left.score)
    .slice(0, LISTED_PACKAGE_COUNT)
    .map((pkg) => ({ name: pkg.name, note: String(pkg.score) }));
};

const listNewest = (packages: Package[]): PackageRow[] =>
{
  return packages
    .toSorted((left, right) => right.firstPublishedAt.getTime() - left.firstPublishedAt.getTime())
    .slice(0, LISTED_PACKAGE_COUNT)
    .map((pkg) => ({ name: pkg.name, note: '✓' }));
};

export const renderRegistry = (params: {
  packages: Package[];
  renderedAt: Date;
  theme: Theme;
}): Markup =>
{
  const theme = params.theme;
  const provedPackages = params.packages.filter((pkg) => pkg.isProved);
  const packageCounts = `${provedPackages.length} of ${params.packages.length}`;

  return buildCard({
    width: WIDTH,
    height: HEIGHT,
    title: `rattlebell.com: ${packageCounts} packages proved, as of ${dateFormat.format(params.renderedAt)}`,
    theme: theme,
    body: svg`<text x="40" y="50" font-family="${fonts.serif}" font-size="28" fill="${theme.ink}">rattlebell.com</text>
<text x="${WIDTH - 40}" y="50" text-anchor="end" font-family="${fonts.sans}" font-size="15" fill="${theme.muted}">as of ${dateFormat.format(params.renderedAt)}</text>
<line x1="40" y1="70" x2="${WIDTH - 40}" y2="70" stroke="${theme.rule}"/>
<text x="36" y="196" font-family="${fonts.serif}" font-size="112" letter-spacing="-3" fill="${theme.proved}">${provedPackages.length}</text>
<text x="40" y="232" font-family="${fonts.sans}" font-size="17" fill="${theme.ink}">packages proved</text>
<text x="40" y="256" font-family="${fonts.sans}" font-size="15" fill="${theme.muted}">of ${params.packages.length} published</text>
${
      drawPackageList({
        x: 270,
        heading: 'Contracts that say the most',
        rows: listBestScored(provedPackages),
        noteColor: theme.accent,
        theme: theme,
      })
    }
${
      drawPackageList({
        x: 640,
        heading: 'Fresh from the prover',
        rows: listNewest(provedPackages),
        noteColor: theme.proved,
        theme: theme,
      })
    }`,
  });
};
