import type { CardInputs } from './cards.ts';
import type { Package } from './model.ts';

export const buildPackage = (overrides: Partial<Package> = {}): Package =>
{
  return {
    name: 'rattlebell__url',
    isProved: true,
    score: 98,
    firstPublishedAt: new Date('2026-12-21T18:29:52.774Z'),
    ...overrides,
  };
};

export const cardInputs: CardInputs = {
  packages: [
    buildPackage(),
    buildPackage({ name: 'rattlebell__hex', score: null }),
    buildPackage({ name: 'refused_package', isProved: false, score: null }),
  ],
  contributionDays: [
    { date: new Date('2026-11-30'), count: 0 },
    { date: new Date('2026-12-01'), count: 4 },
    { date: new Date('2026-12-02'), count: 16 },
  ],
  contractSource: `/// Empty Stack Developer.
pub fn stack() -> Vec<Title>
    ensures { result ≡ [] }
{ Vec::new() }
`,
  bellVersion: '1.2.3',
  renderedAt: new Date('2026-12-26T04:23:00Z'),
};
