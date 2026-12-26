import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { formatPackageName } from './registry.ts';

describe('formatPackageName', () =>
{
  it('shows the scope of a package as the registry does', () =>
  {
    assert.equal(formatPackageName('rattlebell__tls_keys'), '@rattlebell/tls_keys');
    assert.equal(formatPackageName('ratgrep'), 'ratgrep');
  });

  it('cuts a name that is too long for its column', () =>
  {
    assert.equal(formatPackageName('rattlebell__rattlevel_broadcast'), '@rattlebell/rattlevel_broad…');
  });
});
