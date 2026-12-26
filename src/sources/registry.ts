import { readDate, readField, readList, readNumber, readText } from './json.ts';

import type { Package } from '../model.ts';

type PackagePage = { packages: Package[]; nextCursor: string | null; };

const PACKAGE_RANKINGS_URL = 'https://rattlebell.com/api/v1/package-rankings';

const SCORE_MAX = 100;

const packageNameExpression = /^[a-z0-9_]+$/u;

// Every state the registry gives a version, and null for a package without one. A state beyond them fails the run, since
// a count that treats it as unproved would be wrong without anyone noticing.
const checkStates: unknown[] = ['accepted', 'pending', 'refused', 'undecided', 'uncheckable', 'not-checked', null];

const parseScore = (listing: unknown): number | null =>
{
  if (readField(listing, 'score') === null)
  {
    return null;
  }

  const score = readNumber(listing, 'score');

  if (!(score >= 0 && score <= SCORE_MAX))
  {
    throw new Error(`The registry holds the score ${score}, which is outside of 0 to ${SCORE_MAX}.`);
  }

  return score;
};

const parsePackage = (listing: unknown): Package =>
{
  const name = readText(listing, 'name');
  const checkState = readField(listing, 'latestVersionCheckState');

  if (!packageNameExpression.test(name))
  {
    throw new Error('A listing of the registry holds no valid package name.');
  }

  if (!checkStates.includes(checkState))
  {
    throw new Error(`The package ${name} has a check state this program does not know.`);
  }

  return {
    name: name,
    isProved: checkState === 'accepted',
    score: parseScore(listing),
    firstPublishedAt: readDate(listing, 'firstPublishedAt'),
  };
};

const parsePackagePage = (answer: unknown): PackagePage =>
{
  return {
    packages: readList(answer, 'packages').map((listing) => parsePackage(listing)),
    nextCursor: readField(answer, 'nextCursor') === null ? null : readText(answer, 'nextCursor'),
  };
};

export const loadPackages = async (fetchPage: (url: URL) => Promise<unknown>): Promise<Package[]> =>
{
  // By name, because a package published between two requests moves the last one of a page onto the next page too.
  const packagesByName = new Map<string, Package>();
  const requestedCursors = new Set<string>();
  let cursor: string | null = null;

  do
  {
    const url = new URL(PACKAGE_RANKINGS_URL);
    url.searchParams.set('ranking', 'newest');

    if (cursor !== null)
    {
      if (requestedCursors.has(cursor))
      {
        throw new Error(`The registry names the page ${cursor} twice, so its list never ends.`);
      }

      requestedCursors.add(cursor);
      url.searchParams.set('cursor', cursor);
    }

    const page = parsePackagePage(await fetchPage(url));

    for (const pkg of page.packages)
    {
      packagesByName.set(pkg.name, pkg);
    }

    cursor = page.nextCursor;
  }
  while (cursor !== null);

  return Array.from(packagesByName.values());
};
