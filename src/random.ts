import { createHash } from 'node:crypto';

// Numbers from 0 up to 1, the same ones for the same seed on every run.
export const buildSeededRandom = (seedText: string): () => number =>
{
  let drawCount = 0;

  return () =>
  {
    drawCount += 1;

    return createHash('sha256').update(`${seedText}:${drawCount}`).digest().readUInt32BE(0) / 2 ** 32;
  };
};
