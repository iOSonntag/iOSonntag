import { buildSeededRandom } from '../random.ts';
import { drawSky } from '../sky.ts';
import { buildCard, CARD_WIDTH, svg } from '../svg.ts';
import { fonts } from '../theme.ts';

import type { ContributionDay } from '../model.ts';
import type { Star } from '../sky.ts';
import type { Markup } from '../svg.ts';
import type { Theme } from '../theme.ts';

const HEIGHT = 270;
const SIDE_MARGIN = 40;
const SKY_TOP = 78;
const HORIZON = 226;

const monthFormat = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });
const countFormat = new Intl.NumberFormat('en');

const getDayX = (dayIndex: number, dayCount: number): number =>
{
  return SIDE_MARGIN + (dayIndex / Math.max(dayCount - 1, 1)) * (CARD_WIDTH - 2 * SIDE_MARGIN);
};

// A day without a contribution has no star. The root keeps a quiet day visible beside a very busy one.
export const placeDayStars = (days: ContributionDay[]): Star[] =>
{
  const highestCount = Math.max(...days.map((day) => day.count), 1);

  return days.flatMap((day, dayIndex) =>
  {
    if (day.count === 0)
    {
      return [];
    }

    const strength = Math.sqrt(day.count / highestCount);
    const height = buildSeededRandom(day.date.toISOString())();

    return [{
      x: getDayX(dayIndex, days.length),
      y: SKY_TOP + height * (HORIZON - SKY_TOP - 14),
      radius: 1.2 + strength * 3.2,
      brightness: 0.4 + strength * 0.6,
    }];
  });
};

const drawMonthLabel = (firstDay: ContributionDay, x: number): Markup =>
{
  return svg`<text x="${x}" y="250">${monthFormat.format(firstDay.date)}</text>`;
};

export const renderContributions = (inputs: { contributionDays: ContributionDay[]; }, theme: Theme): Markup =>
{
  const days = inputs.contributionDays;
  const totalCount = days.reduce((sum, day) => sum + day.count, 0);
  const monthLabels = days.flatMap((day, dayIndex) =>
  {
    return day.date.getUTCDate() === 1 ? [drawMonthLabel(day, getDayX(dayIndex, days.length))] : [];
  });

  return buildCard({
    height: HEIGHT,
    title: `The last year as a night sky: ${countFormat.format(totalCount)} contributions on GitHub, one star for each active day`,
    theme: theme,
    body: svg`<linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
<stop offset="0.35" stop-color="${theme.paper}"/>
<stop offset="1" stop-color="${theme.paperGlow}"/>
</linearGradient>
<rect width="${CARD_WIDTH}" height="${HORIZON}" fill="url(#dusk)"/>
${drawSky(placeDayStars(days), theme)}
<line x1="0" y1="${HORIZON}" x2="${CARD_WIDTH}" y2="${HORIZON}" stroke="${theme.rule}"/>
<text x="${SIDE_MARGIN}" y="46" font-family="${fonts.serif}" font-size="26" fill="${theme.ink}">The last year, seen from below</text>
<text x="${CARD_WIDTH - SIDE_MARGIN}" y="46" text-anchor="end" font-family="${fonts.sans}" font-size="17" fill="${theme.muted}">${countFormat.format(totalCount)} contributions</text>
<g font-family="${fonts.sans}" font-size="14" fill="${theme.muted}" text-anchor="middle">${monthLabels}</g>`,
  });
};
