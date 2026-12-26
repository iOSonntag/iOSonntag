import { drawCat } from '../cat.ts';
import { listProvedPackages } from '../model.ts';
import { buildSeededRandom } from '../random.ts';
import { drawSky } from '../sky.ts';
import { buildCard, CARD_WIDTH, svg } from '../svg.ts';
import { fonts } from '../theme.ts';

import type { Package } from '../model.ts';
import type { Star } from '../sky.ts';
import type { Markup } from '../svg.ts';
import type { Theme } from '../theme.ts';

type Position = { x: number; y: number; };

type Box = { left: number; top: number; right: number; bottom: number; };

type Constellation = { from: Star; to: Star; };

const HEIGHT = 380;
const SKY_MARGIN = 18;
const CONSTELLATION_MAX_DISTANCE = 62;

// Where no star may stand: behind the name, the count of the packages, and the cat.
const reservedBoxes: Box[] = [
  { left: 48, top: 96, right: 610, bottom: 262 },
  { left: 40, top: 326, right: 560, bottom: 364 },
  { left: 672, top: 70, right: 968, bottom: 380 },
];

const isInsideBox = (position: Position, box: Box): boolean =>
{
  return position.x >= box.left && position.x <= box.right && position.y >= box.top && position.y <= box.bottom;
};

const findFreePosition = (random: () => number): Position =>
{
  while (true)
  {
    const position = {
      x: SKY_MARGIN + random() * (CARD_WIDTH - 2 * SKY_MARGIN),
      y: SKY_MARGIN + random() * (HEIGHT - 2 * SKY_MARGIN),
    };

    if (!reservedBoxes.some((box) => isInsideBox(position, box)))
    {
      return position;
    }
  }
};

// The place follows from the name alone, so a new package adds a star and moves no other.
export const placePackageStar = (pkg: Package): Star =>
{
  const position = findFreePosition(buildSeededRandom(pkg.name));

  if (pkg.score === null)
  {
    return { ...position, radius: 1.5, brightness: 0.6 };
  }

  return { ...position, radius: 1.7 + pkg.score / 50, brightness: 0.7 + pkg.score / 400 };
};

const getDistance = (from: Star, to: Star): number =>
{
  return Math.hypot(from.x - to.x, from.y - to.y);
};

const findNearestStar = (star: Star, stars: Star[]): Star | null =>
{
  const neighbors = stars
    .filter((other) => other !== star && getDistance(star, other) < CONSTELLATION_MAX_DISTANCE)
    .toSorted((left, right) => getDistance(star, left) - getDistance(star, right));

  return neighbors[0] ?? null;
};

// Each star joins its nearest neighbor. Two stars that are nearest to each other share one line.
export const listConstellations = (stars: Star[]): Constellation[] =>
{
  return stars.flatMap((star, index) =>
  {
    const nearest = findNearestStar(star, stars);

    if (nearest === null || (findNearestStar(nearest, stars) === star && stars.indexOf(nearest) < index))
    {
      return [];
    }

    return [{ from: star, to: nearest }];
  });
};

const drawConstellation = (constellation: Constellation): Markup =>
{
  const { from, to } = constellation;

  return svg`<line x1="${from.x}" y1="${from.y}" x2="${to.x}" y2="${to.y}"/>`;
};

export const renderBanner = (inputs: { packages: Package[]; }, theme: Theme): Markup =>
{
  const stars = listProvedPackages(inputs.packages).map((pkg) => placePackageStar(pkg));

  return buildCard({
    height: HEIGHT,
    title: 'Oliver Sonntag, Empty Stack Developer from Planet Earth, beside the cat of rattlebell under a night sky',
    theme: theme,
    body: svg`<radialGradient id="glow" cx="0.82" cy="0.62" r="0.7">
<stop offset="0" stop-color="${theme.paperGlow}"/>
<stop offset="1" stop-color="${theme.paper}"/>
</radialGradient>
<rect width="${CARD_WIDTH}" height="${HEIGHT}" fill="url(#glow)"/>
<g stroke="${theme.codeType}" stroke-opacity="0.45">${listConstellations(stars).map((line) => drawConstellation(line))}</g>
${drawSky(stars, theme)}
${drawCat({ x: 682, y: 84, height: 300 })}
<g font-family="${fonts.serif}" fill="${theme.ink}">
<text x="56" y="170" font-size="76" letter-spacing="-1">Oliver Sonntag</text>
<text x="60" y="212" font-size="27" fill="${theme.muted}">Empty Stack Developer from Planet Earth</text>
<text x="60" y="250" font-size="24" font-style="italic" fill="${theme.accent}">Make it, so you don’t need to fake it.</text>
</g>
<text x="60" y="350" font-family="${fonts.sans}" font-size="16" fill="${theme.muted}">Every star is a proved package on rattlebell.com. Tonight: ${stars.length}.</text>`,
  });
};
