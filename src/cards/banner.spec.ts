import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { buildPackage } from '../cards.fixtures.ts';
import { placePackageStar } from './banner.ts';

describe('placePackageStar', () =>
{
  it('places a package by its name alone', () =>
  {
    const scored = placePackageStar(buildPackage({ score: 98 }));
    const unscored = placePackageStar(buildPackage({ score: null }));

    assert.deepEqual([scored.x, scored.y], [unscored.x, unscored.y]);
    assert.ok(scored.radius > unscored.radius);
  });

  it('keeps every star off the name and the cat', () =>
  {
    const stars = Array.from({ length: 500 }, (_, index) => placePackageStar(buildPackage({ name: `package_${index}` })));

    assert.ok(stars.every((star) => !(star.x > 48 && star.x < 610 && star.y > 96 && star.y < 262)));
    assert.ok(stars.every((star) => !(star.x > 672 && star.x < 968 && star.y > 70)));
  });
});
