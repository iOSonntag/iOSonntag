import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { loadContributionDays } from './contributions.ts';

describe('loadContributionDays', () =>
{
  it('joins the days of all weeks', async () =>
  {
    const answer = {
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
    };

    assert.deepEqual(await loadContributionDays(async () => answer, 'token'), [
      { date: new Date('2026-12-05'), count: 3 },
      { date: new Date('2026-12-06'), count: 0 },
    ]);
  });

  it('fails on the answer GraphQL gives for an error', async () =>
  {
    const answer = { data: null, errors: [{ message: 'Bad credentials' }] };

    await assert.rejects(loadContributionDays(async () => answer, 'token'), /user/u);
  });
});
