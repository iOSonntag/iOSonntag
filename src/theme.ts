export type ThemeName = 'dark' | 'light';

export type Theme = {
  paper: string;
  paperGlow: string;
  ink: string;
  muted: string;
  accent: string;
  rule: string;
  proved: string;
  codeType: string;
  catOutline: string;
};

// The colors of rattlebell.com.
export const themes: Record<ThemeName, Theme> = {
  dark: {
    paper: '#0a0e17',
    paperGlow: '#1b2c3c',
    ink: '#f1f6f8',
    muted: '#9fb0bb',
    accent: '#f6c979',
    rule: '#22303c',
    proved: '#3ecf8e',
    codeType: '#9dc9b3',
    catOutline: '#0a0e17',
  },
  light: {
    paper: '#f1f6f8',
    paperGlow: '#ffe9c7',
    ink: '#0a0e17',
    muted: '#4a5863',
    accent: '#7a4e0e',
    rule: '#c6d5dc',
    proved: '#1a7f4f',
    codeType: '#2c6e58',
    catOutline: '#0a0e17',
  },
};

// An SVG that GitHub shows as an image loads no font, so each family is one the system of the reader holds.
export const fonts = {
  serif: '"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif',
  sans: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif',
  mono: 'ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',
};
