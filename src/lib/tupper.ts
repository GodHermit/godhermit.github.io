/**
 * Tupper's formula plots a 106 × 17 bitmap at height k. Read the picture column
 * by column, bottom to top, as one binary number, multiply by 17: that is k.
 */
const WIDTH = 106;
const HEIGHT = 17;

const GLYPHS: Record<string, string[]> = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['111', '010', '010', '010', '010', '010', '111'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  N: ['10001', '11001', '11001', '10101', '10011', '10011', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
};

/** Sets text in a 5 × 7 pixel face, centred on the grid. */
export function setInPixels(text: string) {
  const letters = [...text].map(letter => GLYPHS[letter]);
  const gap = 2;
  const textWidth = letters.reduce(
    (sum, glyph) => sum + glyph[0].length + gap,
    -gap
  );
  const top = (HEIGHT - 7) / 2;
  let left = Math.floor((WIDTH - textWidth) / 2);

  const pixels: [number, number][] = [];
  for (const glyph of letters) {
    glyph.forEach((row, y) =>
      [...row].forEach((bit, x) => {
        if (bit === '1') pixels.push([left + x, top + y]);
      })
    );
    left += glyph[0].length + gap;
  }
  return pixels;
}

export function heightOf(pixels: [number, number][]) {
  let k = BigInt(0);
  for (const [x, y] of pixels) {
    k |= BigInt(1) << BigInt(HEIGHT * x + (HEIGHT - 1 - y));
  }
  return (k * BigInt(HEIGHT)).toString();
}
