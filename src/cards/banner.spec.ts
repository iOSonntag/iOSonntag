import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { buildPackage } from '../cards.fixtures.ts';
import { listConstellations, placePackageStar } from './banner.ts';

describe('placePackageStar', () =>
{
  it('places a package by its name alone, and draws it larger once it has a score', () =>
  {
    const scored = placePackageStar(buildPackage({ score: 98 }));
    const unscored = placePackageStar(buildPackage({ score: null }));

    assert.deepEqual([scored.x, scored.y], [unscored.x, unscored.y]);
    assert.ok(scored.radius > unscored.radius);
  });
});

describe('listConstellations', () =>
{
  it('joins each star to its nearest neighbor, two mutual ones once, and a distant one not at all', () =>
  {
    const [left, middle, right, distant] = [0, 10, 30, 500].map((x) => ({ x: x, y: 0, radius: 1, brightness: 1 }));
    assert.ok(left && middle && right && distant);

    assert.deepEqual(listConstellations([left, middle, right, distant]), [
      { from: left, to: middle },
      { from: right, to: middle },
    ]);
  });
});
