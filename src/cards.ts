import { renderBanner } from './cards/banner.ts';
import { renderContract } from './cards/contract.ts';
import { renderContributions } from './cards/contributions.ts';
import { renderRegistry } from './cards/registry.ts';
import { themes } from './theme.ts';

import type { ContributionDay, Package } from './model.ts';
import type { Markup } from './svg.ts';
import type { Theme } from './theme.ts';

export type CardInputs = {
  packages: Package[];
  contributionDays: ContributionDay[];
  contractSource: string;
  bellVersion: string;
  renderedAt: Date;
};

export type RenderedCard = { fileName: string; content: string; };

const cards: Record<string, (inputs: CardInputs, theme: Theme) => Markup> = {
  banner: renderBanner,
  contract: renderContract,
  registry: renderRegistry,
  contributions: renderContributions,
};

export const renderCards = (inputs: CardInputs): RenderedCard[] =>
{
  return Object.entries(cards).flatMap(([cardName, renderCard]) =>
  {
    return Object.entries(themes).map(([themeName, theme]) => ({
      fileName: `${cardName}-${themeName}.svg`,
      content: renderCard(inputs, theme).toString(),
    }));
  });
};
