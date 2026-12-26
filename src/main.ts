import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { renderCards } from './cards.ts';
import { loadContributionDays } from './sources/contributions.ts';
import { readField, readText } from './sources/json.ts';
import { loadPackages } from './sources/registry.ts';

const projectFolder = join(import.meta.dirname, '..');

const loadBellVersion = async (): Promise<string> =>
{
  const manifest: unknown = JSON.parse(await readFile(join(projectFolder, 'package.json'), 'utf8'));

  return readText(readField(manifest, 'devDependencies'), 'rattlebell');
};

const outputFolder = process.argv[2];
const githubToken = process.env['GITHUB_TOKEN'];

if (outputFolder === undefined || githubToken === undefined)
{
  throw new Error('Usage: GITHUB_TOKEN=<token> node src/main.ts <output folder>');
}

const [packages, contributionDays, contractSource, bellVersion] = await Promise.all([
  loadPackages(),
  loadContributionDays(githubToken),
  readFile(join(projectFolder, 'contract/src/lib.rt'), 'utf8'),
  loadBellVersion(),
]);

const renderedCards = renderCards({
  packages: packages,
  contributionDays: contributionDays,
  contractSource: contractSource,
  bellVersion: bellVersion,
  renderedAt: new Date(),
});

await mkdir(outputFolder, { recursive: true });
await Promise.all(renderedCards.map((card) => writeFile(join(outputFolder, card.fileName), card.content)));
