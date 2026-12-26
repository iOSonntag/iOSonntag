import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { placeDayStars } from './contributions.ts';

describe('placeDayStars', () =>
{
  it('gives a star to each active day, brighter the more it holds', () =>
  {
    const stars = placeDayStars([
      { date: new Date('2026-12-01'), count: 1 },
      { date: new Date('2026-12-02'), count: 0 },
      { date: new Date('2026-12-03'), count: 100 },
    ]);

    assert.equal(stars.length, 2);
    assert.deepEqual(stars.map((star) => star.x), [40, 960]);
    assert.deepEqual(stars.map((star) => star.brightness), [0.46, 1]);
  });
});
