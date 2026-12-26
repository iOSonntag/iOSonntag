import { fetchJson, readDate, readField, readList, readNumber } from './json.ts';

import type { ContributionDay } from '../model.ts';

const GITHUB_GRAPHQL_URL = 'https://api.github.com/graphql';
const GITHUB_LOGIN = 'iOSonntag';

const CONTRIBUTIONS_QUERY = `query ($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}`;

export const parseContributionDays = (answer: unknown): ContributionDay[] =>
{
  const collection = readField(readField(readField(answer, 'data'), 'user'), 'contributionsCollection');
  const weeks = readList(readField(collection, 'contributionCalendar'), 'weeks');

  return weeks
    .flatMap((week) => readList(week, 'contributionDays'))
    .map((day) => ({ date: readDate(day, 'date'), count: readNumber(day, 'contributionCount') }));
};

export const loadContributionDays = async (githubToken: string): Promise<ContributionDay[]> =>
{
  const answer = await fetchJson(new URL(GITHUB_GRAPHQL_URL), {
    method: 'POST',
    headers: { 'authorization': `Bearer ${githubToken}`, 'content-type': 'application/json' },
    body: JSON.stringify({ query: CONTRIBUTIONS_QUERY, variables: { login: GITHUB_LOGIN } }),
  });

  return parseContributionDays(answer);
};
