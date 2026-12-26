import { renderBanner } from './cards/banner.ts';
import { renderContract } from './cards/contract.ts';
import { renderContributions } from './cards/contributions.ts';
import { renderRegistry } from './cards/registry.ts';
import { themes } from './theme.ts';

import type { CardInputs } from './model.ts';
import type { Markup } from './svg.ts';
import type { Theme } from './theme.ts';

type Card = {
  name: string;
  render: (inputs: CardInputs, theme: Theme) => Markup;
};

type RenderedCard = { fileName: string; content: string; };

const cards: Card[] = [
  { name: 'banner', render: (inputs, theme) => renderBanner(inputs.packages, theme) },
  {
    name: 'contract',
    render: (inputs, theme) =>
    {
      return renderContract({
        contractSource: inputs.contractSource,
        bellVersion: inputs.bellVersion,
        theme: theme,
      });
    },
  },
  {
    name: 'registry',
    render: (inputs, theme) =>
    {
      return renderRegistry({ packages: inputs.packages, renderedAt: inputs.renderedAt, theme: theme });
    },
  },
  { name: 'contributions', render: (inputs, theme) => renderContributions(inputs.contributionDays, theme) },
];

export const renderCards = (inputs: CardInputs): RenderedCard[] =>
{
  return cards.flatMap((card) =>
  {
    return Object.entries(themes).map(([themeName, theme]) => ({
      fileName: `${card.name}-${themeName}.svg`,
      content: card.render(inputs, theme).toString(),
    }));
  });
};
