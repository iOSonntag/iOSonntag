import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { svg } from './svg.ts';

describe('svg', () =>
{
  it('escapes a text', () =>
  {
    assert.equal(svg`<text>${`<b> & "it's"`}</text>`.toString(), '<text>&lt;b&gt; &amp; &quot;it&#39;s&quot;</text>');
  });

  it('keeps markup and joins a list of it', () =>
  {
    assert.equal(svg`<g>${[svg`<a/>`, svg`<b/>`]}</g>`.toString(), '<g><a/><b/></g>');
  });

  it('rounds a number to two digits', () =>
  {
    assert.equal(svg`${1.23456}`.toString(), '1.23');
  });
});
