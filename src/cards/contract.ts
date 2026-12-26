import { buildCard, CARD_WIDTH, svg } from '../svg.ts';
import { fonts } from '../theme.ts';

import type { Markup } from '../svg.ts';
import type { Theme } from '../theme.ts';

const TERMINAL_X = 596;
const HEADER_HEIGHT = 48;
const LINE_HEIGHT = 28;
const CODE_TOP = HEADER_HEIGHT + 36;
const BOTTOM_PADDING = 20;

const COMMAND = 'bell check';
const TYPING_START_SECONDS = 1.2;
const KEYSTROKE_SECONDS = 0.11;
const VERDICT_SECONDS = 3.4;

type TokenKind = 'comment' | 'keyword' | 'type' | 'plain';

type CodeToken = { kind: TokenKind; text: string; };

const codeTokenExpression = /\/\/.*|[A-Za-z_]\w*|[^A-Za-z_/]+|\//gu;
const typeNameExpression = /^[A-Z]/u;
const rattleKeywords = ['pub', 'enum', 'fn', 'ensures'];

const getTokenKind = (text: string): TokenKind =>
{
  if (text.startsWith('//'))
  {
    return 'comment';
  }

  if (rattleKeywords.includes(text))
  {
    return 'keyword';
  }

  return typeNameExpression.test(text) ? 'type' : 'plain';
};

export const splitCodeTokens = (line: string): CodeToken[] =>
{
  return Array.from(line.matchAll(codeTokenExpression), ([text]) => ({ kind: getTokenKind(text), text: text }));
};

const drawCodeLine = (params: {
  line: string;
  y: number;
  theme: Theme;
}): Markup =>
{
  const colors: Record<TokenKind, string> = {
    comment: params.theme.muted,
    keyword: params.theme.accent,
    type: params.theme.codeType,
    plain: params.theme.ink,
  };
  const tokens = splitCodeTokens(params.line).map((token) =>
  {
    return svg`<tspan fill="${colors[token.kind]}">${token.text}</tspan>`;
  });
  const provedMark = params.line.trimStart().startsWith('ensures')
    ? svg`<text class="verdict" x="${TERMINAL_X - 28}" y="${params.y}" text-anchor="end" fill="${params.theme.proved}">✓</text>`
    : svg``;

  return svg`<text x="36" y="${params.y}" xml:space="preserve">${tokens}</text>${provedMark}`;
};

const drawTypedCommand = (): Markup[] =>
{
  return Array.from(COMMAND, (character, characterIndex) =>
  {
    const delaySeconds = TYPING_START_SECONDS + characterIndex * KEYSTROKE_SECONDS;

    return svg`<tspan class="typed" style="animation-delay:${delaySeconds}s">${character}</tspan>`;
  });
};

export const renderContract = (inputs: { contractSource: string; bellVersion: string; }, theme: Theme): Markup =>
{
  const lines = inputs.contractSource.trimEnd().split('\n');
  const codeLines = lines.map((line, lineIndex) =>
  {
    return drawCodeLine({ line: line, y: CODE_TOP + lineIndex * LINE_HEIGHT, theme: theme });
  });
  const height = CODE_TOP + (lines.length - 1) * LINE_HEIGHT + BOTTOM_PADDING + 8;
  const terminalLeft = TERMINAL_X + 28;

  return buildCard({
    height: height,
    title: 'Oliver Sonntag as a contract in Rattle: an empty stack of titles, and a next project that is made and not faked. Beside it, bell check says that every contract holds',
    theme: theme,
    body: svg`<style>
.typed { animation: appear 0.1s linear both; }
.verdict { animation: appear 0.4s ease-out ${VERDICT_SECONDS}s both; }
.cursor { animation: appear 0.4s ease-out ${VERDICT_SECONDS}s both, blink-cursor 1.1s step-end ${VERDICT_SECONDS + 1}s 5; }
@keyframes appear { from { fill-opacity: 0; } to { fill-opacity: 1; } }
@keyframes blink-cursor { 50% { fill-opacity: 0; } }
</style>
<rect x="${TERMINAL_X}" width="${CARD_WIDTH - TERMINAL_X}" height="${height}" fill="${theme.rule}" fill-opacity="0.35"/>
<line x1="${TERMINAL_X}" y1="0" x2="${TERMINAL_X}" y2="${height}" stroke="${theme.rule}"/>
<line x1="0" y1="${HEADER_HEIGHT}" x2="${CARD_WIDTH}" y2="${HEADER_HEIGHT}" stroke="${theme.rule}"/>
<g font-family="${fonts.sans}" font-size="15" fill="${theme.muted}">
<text x="36" y="30">contract/src/lib.rt</text>
<text x="${terminalLeft}" y="30">bell ${inputs.bellVersion}</text>
</g>
<g font-family="${fonts.mono}" font-size="18">${codeLines}</g>
<g font-family="${fonts.mono}" font-size="18" fill="${theme.ink}">
<text x="${terminalLeft}" y="${CODE_TOP}" xml:space="preserve"><tspan fill="${theme.muted}">$ </tspan>${drawTypedCommand()}</text>
<text class="verdict" x="${terminalLeft}" y="${CODE_TOP + 2 * LINE_HEIGHT}" font-weight="600" fill="${theme.proved}">◆ Every contract holds</text>
<rect class="verdict" x="${terminalLeft}" y="${CODE_TOP + 3 * LINE_HEIGHT - 9}" width="320" height="4" rx="2" fill="${theme.proved}"/>
<text class="verdict" x="${terminalLeft}" y="${CODE_TOP + 4 * LINE_HEIGHT}" fill="${theme.muted}">1 of 1 package proved</text>
<text class="verdict" x="${terminalLeft}" y="${CODE_TOP + 6 * LINE_HEIGHT}" fill="${theme.muted}">$</text>
<rect class="cursor" x="${terminalLeft + 22}" y="${CODE_TOP + 6 * LINE_HEIGHT - 16}" width="10" height="20" fill="${theme.accent}"/>
</g>`,
  });
};
