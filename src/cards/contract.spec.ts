import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { splitCodeTokens } from './contract.ts';

describe('splitCodeTokens', () =>
{
  it('loses no character of the contract', async () =>
  {
    const source = await readFile(join(import.meta.dirname, '../../contract/src/lib.rt'), 'utf8');
    const lines = source.split('\n');

    assert.deepEqual(lines.map((line) => splitCodeTokens(line).map((token) => token.text).join('')), lines);
  });

  it('names the kind of each token', () =>
  {
    assert.deepEqual(splitCodeTokens('pub fn next() -> Work'), [
      { kind: 'keyword', text: 'pub' },
      { kind: 'plain', text: ' ' },
      { kind: 'keyword', text: 'fn' },
      { kind: 'plain', text: ' ' },
      { kind: 'plain', text: 'next' },
      { kind: 'plain', text: '() -> ' },
      { kind: 'type', text: 'Work' },
    ]);
  });
});
