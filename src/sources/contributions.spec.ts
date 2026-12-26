import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { parseContributionDays } from './contributions.ts';

describe('parseContributionDays', () =>
{
  it('joins the days of all weeks', () =>
  {
    const days = parseContributionDays({
      data: {
        user: {
          contributionsCollection: {
            contributionCalendar: {
              weeks: [
                { contributionDays: [{ date: '2026-12-05', contributionCount: 3 }] },
                { contributionDays: [{ date: '2026-12-06', contributionCount: 0 }] },
              ],
            },
          },
        },
      },
    });

    assert.deepEqual(days, [
      { date: new Date('2026-12-05'), count: 3 },
      { date: new Date('2026-12-06'), count: 0 },
    ]);
  });

  it('refuses the answer GraphQL gives for an error', () =>
  {
    assert.throws(() => parseContributionDays({ data: null, errors: [{ message: 'Bad credentials' }] }), /user/u);
  });
});
