import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { loadPackages, parsePackagePage } from './registry.ts';

const listing = {
  name: 'rattlebell__url',
  latestVersionCheckState: 'accepted',
  score: 98,
  firstPublishedAt: '2026-12-21T18:29:52.774Z',
};

describe('parsePackagePage', () =>
{
  it('reads a package with and one without a score', () =>
  {
    const page = parsePackagePage({
      packages: [listing, { ...listing, latestVersionCheckState: 'refused', score: null }],
      nextCursor: null,
    });

    assert.deepEqual(page.packages.map((pkg) => [pkg.isProved, pkg.score]), [[true, 98], [false, null]]);
  });

  it('refuses an answer without a field it needs', () =>
  {
    assert.throws(() => parsePackagePage({ packages: [{ name: 'x' }], nextCursor: null }), /latestVersionCheckState/u);
  });
});

describe('loadPackages', () =>
{
  it('follows the cursor to the last page', async (context) =>
  {
    const requestedCursors: (string | null)[] = [];

    context.mock.method(globalThis, 'fetch', async (url: URL) =>
    {
      const cursor = url.searchParams.get('cursor');
      requestedCursors.push(cursor);

      return Response.json({ packages: [listing], nextCursor: cursor === null ? '50' : null });
    });

    const packages = await loadPackages();

    assert.equal(packages.length, 2);
    assert.deepEqual(requestedCursors, [null, '50']);
  });
});
