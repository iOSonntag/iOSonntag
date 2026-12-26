import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { loadPackages } from './registry.ts';

import type { Package } from '../model.ts';

const listing = {
  name: 'rattlebell__url',
  latestVersionCheckState: 'accepted',
  score: 98,
  firstPublishedAt: '2026-12-21T18:29:52.774Z',
};

const loadSinglePage = async (listings: unknown[]): Promise<Package[]> =>
{
  return loadPackages(async () => ({ packages: listings, nextCursor: null }));
};

describe('loadPackages', () =>
{
  it('reads a proved package with a score and a refused one without', async () =>
  {
    const packages = await loadSinglePage([
      listing,
      { ...listing, name: 'refused', latestVersionCheckState: 'refused', score: null },
    ]);

    assert.deepEqual(packages.map((pkg) => [pkg.isProved, pkg.score]), [[true, 98], [false, null]]);
  });

  it('follows the cursor and counts a package once that moved onto the next page', async () =>
  {
    const pages: Record<string, unknown> = {
      first: { packages: [listing], nextCursor: '50' },
      50: { packages: [listing, { ...listing, name: 'rattlebell__hex' }], nextCursor: null },
    };

    const packages = await loadPackages(async (url) => pages[url.searchParams.get('cursor') ?? 'first']);

    assert.deepEqual(packages.map((pkg) => pkg.name), ['rattlebell__url', 'rattlebell__hex']);
  });

  it('fails on a page that names itself as the next one', async () =>
  {
    await assert.rejects(loadPackages(async () => ({ packages: [listing], nextCursor: '50' })), /never ends/u);
  });

  it('fails on a missing field, an unknown check state, a score out of range, and an invalid name', async () =>
  {
    await assert.rejects(loadSinglePage([{ name: 'url' }]), /latestVersionCheckState/u);
    await assert.rejects(loadSinglePage([{ ...listing, latestVersionCheckState: 'blessed' }]), /check state/u);
    await assert.rejects(loadSinglePage([{ ...listing, score: 101 }]), /outside of 0 to 100/u);
    await assert.rejects(loadSinglePage([{ ...listing, name: '<script>' }]), /package name/u);
  });
});
