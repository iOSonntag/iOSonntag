import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { buildPackage, cardInputs } from './cards.fixtures.ts';
import { renderCards } from './cards.ts';

const findCard = (cards: ReturnType<typeof renderCards>, fileName: string): string =>
{
  const card = cards.find((candidate) => candidate.fileName === fileName);
  assert.ok(card);

  return card.content;
};

describe('renderCards', () =>
{
  it('renders exactly the files the README shows', async () =>
  {
    const readme = await readFile(join(import.meta.dirname, '../README.md'), 'utf8');
    const shownFileNames = Array.from(readme.matchAll(/\/iOSonntag\/cards\/([^"]+)"/gu), (match) => match[1]);

    assert.deepEqual(shownFileNames.toSorted(), renderCards(cardInputs).map((card) => card.fileName).toSorted());
  });

  it('counts only proved packages, in the banner and on the registry card alike', () =>
  {
    const cards = renderCards(cardInputs);

    assert.match(findCard(cards, 'banner-dark.svg'), /Tonight: 2\./u);
    assert.match(findCard(cards, 'registry-dark.svg'), /2 of 3 packages proved, as of December 26, 2026/u);
    assert.doesNotMatch(findCard(cards, 'registry-dark.svg'), /refused_package/u);
  });

  it('escapes the name of a package', () =>
  {
    const cards = renderCards({ ...cardInputs, packages: [buildPackage({ name: '<a href="x">&' })] });

    assert.match(findCard(cards, 'registry-light.svg'), /&lt;a href=&quot;x&quot;&gt;&amp;/u);
    assert.doesNotMatch(findCard(cards, 'registry-light.svg'), /<a href/u);
  });

  it('shows the pinned bell beside the contract', () =>
  {
    assert.match(findCard(renderCards(cardInputs), 'contract-dark.svg'), /bell 1\.2\.3/u);
  });

  it('renders without a package and without a contribution', () =>
  {
    const cards = renderCards({ ...cardInputs, packages: [], contributionDays: [] });

    assert.ok(cards.every((card) => !card.content.includes('NaN') && !card.content.includes('Infinity')));
  });
});
