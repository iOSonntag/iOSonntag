import { fetchJson, readDate, readField, readList, readNumber, readText } from './json.ts';

import type { Package } from '../model.ts';

const PACKAGE_RANKINGS_URL = 'https://rattlebell.com/api/v1/package-rankings';

type PackagePage = { packages: Package[]; nextCursor: string | null; };

const parsePackage = (listing: unknown): Package =>
{
  return {
    name: readText(listing, 'name'),
    isProved: readField(listing, 'latestVersionCheckState') === 'accepted',
    score: readField(listing, 'score') === null ? null : readNumber(listing, 'score'),
    firstPublishedAt: readDate(listing, 'firstPublishedAt'),
  };
};

export const parsePackagePage = (answer: unknown): PackagePage =>
{
  return {
    packages: readList(answer, 'packages').map((listing) => parsePackage(listing)),
    nextCursor: readField(answer, 'nextCursor') === null ? null : readText(answer, 'nextCursor'),
  };
};

export const loadPackages = async (): Promise<Package[]> =>
{
  const packages: Package[] = [];
  let cursor: string | null = null;

  do
  {
    const url = new URL(PACKAGE_RANKINGS_URL);
    url.searchParams.set('ranking', 'newest');

    if (cursor !== null)
    {
      url.searchParams.set('cursor', cursor);
    }

    const page = parsePackagePage(await fetchJson(url));
    packages.push(...page.packages);
    cursor = page.nextCursor;
  }
  while (cursor !== null);

  return packages;
};
