import { svg } from './svg.ts';

import type { Markup } from './svg.ts';
import type { Theme } from './theme.ts';

export type Star = {
  x: number;
  y: number;
  radius: number;
  // From 0 to 1.
  brightness: number;
};

const GLOW_MIN_BRIGHTNESS = 0.8;
const TWINKLE_SECONDS = 7;

const drawGlow = (star: Star): Markup =>
{
  return svg`<circle cx="${star.x}" cy="${star.y}" r="${star.radius * 5}" fill="url(#star-glow)"/>`;
};

const drawStar = (star: Star, index: number, theme: Theme): Markup =>
{
  // A step that shares no factor with the length of the cycle, so neighbors never twinkle together.
  const delaySeconds = -((index * 2.3) % TWINKLE_SECONDS);

  return svg`<circle class="star" cx="${star.x}" cy="${star.y}" r="${star.radius}" fill="${theme.ink}" opacity="${star.brightness}" style="animation-delay:${delaySeconds}s"/>`;
};

export const drawSky = (stars: Star[], theme: Theme): Markup =>
{
  const glowingStars = stars.filter((star) => star.brightness >= GLOW_MIN_BRIGHTNESS);

  return svg`<style>
.star { animation: twinkle ${TWINKLE_SECONDS}s ease-in-out infinite; }
@keyframes twinkle { 50% { opacity: 0.25; } }
</style>
<radialGradient id="star-glow">
<stop offset="0" stop-color="${theme.accent}" stop-opacity="0.55"/>
<stop offset="1" stop-color="${theme.accent}" stop-opacity="0"/>
</radialGradient>
${glowingStars.map((star) => drawGlow(star))}
${stars.map((star, index) => drawStar(star, index, theme))}`;
};
