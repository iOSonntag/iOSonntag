import { drawCat } from '../cat.ts';
import { buildSeededRandom } from '../random.ts';
import { drawSky } from '../sky.ts';
import { buildCard, svg } from '../svg.ts';
import { fonts } from '../theme.ts';

import type { Package } from '../model.ts';
import type { Star } from '../sky.ts';
import type { Markup } from '../svg.ts';
import type { Theme } from '../theme.ts';

type Box = { left: number; top: number; right: number; bottom: number; };

const WIDTH = 1000;
const HEIGHT = 380;
const SKY_MARGIN = 18;
const CONSTELLATION_MAX_DISTANCE = 62;

// Where no star may stand: behind the name and behind the cat.
const reservedBoxes: Box[] = [
  { left: 48, top: 96, right: 610, bottom: 262 },
  { left: 40, top: 326, right: 560, bottom: 364 },
  { left: 672, top: 70, right: 968, bottom: 380 },
];

const isInsideBox = (x: number, y: number, box: Box): boolean =>
{
  return x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
};

// The place follows from the name alone, so a new package adds a star and moves no other.
export const placePackageStar = (pkg: Package): Star =>
{
  const random = buildSeededRandom(pkg.name);
  let x: number;
  let y: number;

  do
  {
    x = SKY_MARGIN + random() * (WIDTH - 2 * SKY_MARGIN);
    y = SKY_MARGIN + random() * (HEIGHT - 2 * SKY_MARGIN);
  }
  while (reservedBoxes.some((box) => isInsideBox(x, y, box)));

  if (pkg.score === null)
  {
    return { x: x, y: y, radius: 1.5, brightness: 0.6 };
  }

  return { x: x, y: y, radius: 1.7 + pkg.score / 50, brightness: 0.7 + pkg.score / 400 };
};

const findNearestStar = (star: Star, stars: Star[]): Star | null =>
{
  const others = stars.filter((other) => other !== star);

  return others.reduce<Star | null>((nearest, other) =>
  {
    const distance = Math.hypot(star.x - other.x, star.y - other.y);
    const nearestDistance = nearest === null
      ? CONSTELLATION_MAX_DISTANCE
      : Math.hypot(star.x - nearest.x, star.y - nearest.y);

    return distance < nearestDistance ? other : nearest;
  }, null);
};

const drawConstellationLine = (star: Star, stars: Star[], theme: Theme): Markup =>
{
  const nearest = findNearestStar(star, stars);

  if (nearest === null)
  {
    return svg``;
  }

  return svg`<line x1="${star.x}" y1="${star.y}" x2="${nearest.x}" y2="${nearest.y}" stroke="${theme.codeType}" stroke-opacity="0.35"/>`;
};

export const renderBanner = (packages: Package[], theme: Theme): Markup =>
{
  const provedPackages = packages.filter((pkg) => pkg.isProved);
  const stars = provedPackages.map((pkg) => placePackageStar(pkg));

  return buildCard({
    width: WIDTH,
    height: HEIGHT,
    title: 'Oliver Sonntag, Empty Stack Developer from Planet Earth, beside the cat of rattlebell under a night sky',
    theme: theme,
    body: svg`<radialGradient id="glow" cx="0.82" cy="0.62" r="0.7">
<stop offset="0" stop-color="${theme.paperGlow}"/>
<stop offset="1" stop-color="${theme.paper}"/>
</radialGradient>
<rect width="${WIDTH}" height="${HEIGHT}" fill="url(#glow)"/>
${stars.map((star) => drawConstellationLine(star, stars, theme))}
${drawSky(stars, theme)}
${drawCat({ x: 682, y: 84, height: 300, theme: theme })}
<g font-family="${fonts.serif}" fill="${theme.ink}">
<text x="56" y="170" font-size="76" letter-spacing="-1">Oliver Sonntag</text>
<text x="60" y="212" font-size="27" fill="${theme.muted}">Empty Stack Developer from Planet Earth</text>
<text x="60" y="250" font-size="24" font-style="italic" fill="${theme.accent}">Make it, so you don’t need to fake it.</text>
</g>
<text x="60" y="350" font-family="${fonts.sans}" font-size="16" fill="${theme.muted}">Every star is a proved package on rattlebell.com. Tonight: ${provedPackages.length}.</text>`,
  });
};
