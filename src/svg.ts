import type { Theme } from './theme.ts';

class EscapedMarkup
{
  readonly #text: string;

  constructor(text: string)
  {
    this.#text = text;
  }

  toString(): string
  {
    return this.#text;
  }
}

// Only the tag svg makes one, so a card can hold no text that was not escaped.
export type Markup = EscapedMarkup;

type MarkupValue = Markup | Markup[] | string | number;

const escapeText = (text: string): string =>
{
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
};

const formatMarkupValue = (value: MarkupValue): string =>
{
  if (Array.isArray(value))
  {
    return value.join('');
  }

  if (value instanceof EscapedMarkup)
  {
    return value.toString();
  }

  if (typeof value === 'number')
  {
    return String(Math.round(value * 100) / 100);
  }

  return escapeText(value);
};

export const svg = (strings: TemplateStringsArray, ...values: MarkupValue[]): Markup =>
{
  return new EscapedMarkup(String.raw({ raw: strings }, ...values.map((value) => formatMarkupValue(value))));
};

export const CARD_WIDTH = 1000;

// The styles of a card describe its finished state, and each animation starts from before it. So the still of a reader
// who wants less motion is the finished card.
export const buildCard = (params: {
  height: number;
  title: string;
  theme: Theme;
  body: Markup;
}): Markup =>
{
  return svg`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CARD_WIDTH} ${params.height}" width="${CARD_WIDTH}" height="${params.height}" role="img" aria-label="${params.title}">
<title>${params.title}</title>
<style>@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }</style>
<clipPath id="frame"><rect width="${CARD_WIDTH}" height="${params.height}" rx="14"/></clipPath>
<g clip-path="url(#frame)">
<rect width="${CARD_WIDTH}" height="${params.height}" fill="${params.theme.paper}"/>
${params.body}
</g>
<rect x="0.5" y="0.5" width="${CARD_WIDTH - 1}" height="${params.height - 1}" rx="13.5" fill="none" stroke="${params.theme.rule}"/>
</svg>
`;
};
