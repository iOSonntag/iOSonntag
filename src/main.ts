import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import manifest from '../package.json' with { type: 'json' };
import { renderCards } from './cards.ts';
import { loadContributionDays } from './sources/contributions.ts';
import { fetchJson } from './sources/json.ts';
import { loadPackages } from './sources/registry.ts';

const projectFolder = join(import.meta.dirname, '..');
const outputFolder = join(projectFolder, 'dist');
const githubToken = process.env['GITHUB_TOKEN'];

if (githubToken === undefined)
{
  throw new Error('GITHUB_TOKEN is not set. The contributions come from the GraphQL API of GitHub, which needs one.');
}

const [packages, contributionDays, contractSource] = await Promise.all([
  loadPackages(fetchJson),
  loadContributionDays(fetchJson, githubToken),
  readFile(join(projectFolder, 'contract/src/lib.rt'), 'utf8'),
]);

const renderedCards = renderCards({
  packages: packages,
  contributionDays: contributionDays,
  contractSource: contractSource,
  bellVersion: manifest.devDependencies.rattlebell,
  renderedAt: new Date(),
});

await mkdir(outputFolder, { recursive: true });
await Promise.all(renderedCards.map((card) => writeFile(join(outputFolder, card.fileName), card.content)));
