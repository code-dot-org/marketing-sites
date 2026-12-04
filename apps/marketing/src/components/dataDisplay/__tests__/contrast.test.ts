// The Storybook a11y addon has colour-contrast off, so the report's colour
// pairs are checked here: text 4.5:1 (3:1 when large), graphics 3:1.
import {
  SCORE_BANDS,
  TIER_BADGES,
} from '@/modules/stateOfDigitalFluency/constants';
import {MUTED} from '@/modules/stateOfDigitalFluency/sections/print/PrintLayout';
import {NATIONAL_LINE_COLOR} from '@/modules/stateOfDigitalFluency/sections/print/PrintRankChart';

import {CODEAI as C, readableOn, shade} from '../codeaiColors';

const channel = (hex: string, i: number) => {
  const v = parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255;
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};

const luminance = (hex: string) =>
  0.2126 * channel(hex, 0) +
  0.7152 * channel(hex, 1) +
  0.0722 * channel(hex, 2);

const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// Badge's light appearance (Badge.tsx BADGE_PALETTE): Light fill, Dark text;
// Black uses Gray 1 and Gray 8.
const BADGE_LIGHT = {
  black: [C.gray8, C.gray1],
  purple: [C.purpleDark, C.purpleLight],
  blue: [C.blueDark, C.blueLight],
  orange: [C.orangeDark, C.orangeLight],
  pink: [C.pinkDark, C.pinkLight],
  green: [C.greenDark, C.greenLight],
} as const;

describe('report colour contrast', () => {
  it.each(Object.entries(TIER_BADGES))(
    'tier badge %s text meets 4.5:1',
    (_, color) => {
      const [fg, bg] = BADGE_LIGHT[color];
      expect(contrast(fg, bg)).toBeGreaterThanOrEqual(4.5);
    },
  );

  it('white text on the Purple Dark score band meets 4.5:1', () => {
    expect(contrast(C.white, C.purpleDark)).toBeGreaterThanOrEqual(4.5);
  });

  const bands = SCORE_BANDS.map(b => [b.label, b] as const);

  it.each(bands)('score band %s text meets 4.5:1 on its fill', (_, b) => {
    expect(contrast(b.text, b.fill)).toBeGreaterThanOrEqual(4.5);
  });

  // The two lightest bands are under 3:1 on white by design (no outlines).
  // Every ranked bar has its value printed beside it, so the colour isn't the
  // only carrier of the data; the bands still have to stand off the tracks.
  it.each(bands)('score band %s bars stand off the bar tracks', (_, b) => {
    for (const track of [C.gray1, '#F0F0F0', '#F2F2F2']) {
      expect(contrast(b.fill, track)).toBeGreaterThanOrEqual(1.25);
    }
  });

  it('neighbouring score bands differ by at least 1.5:1', () => {
    for (let i = 1; i < SCORE_BANDS.length; i++) {
      expect(
        contrast(SCORE_BANDS[i - 1].fill, SCORE_BANDS[i].fill),
      ).toBeGreaterThanOrEqual(1.5);
    }
  });

  it.each(bands)(
    'map focus outline on the hovered %s band meets 3:1',
    (_, b) => {
      const hovered = shade(b.fill);
      expect(contrast(readableOn(hovered), hovered)).toBeGreaterThanOrEqual(3);
    },
  );

  it('print muted text on white meets 4.5:1', () => {
    expect(contrast(MUTED, C.white)).toBeGreaterThanOrEqual(4.5);
  });

  it('print national-average line on white meets 3:1', () => {
    expect(contrast(NATIONAL_LINE_COLOR, C.white)).toBeGreaterThanOrEqual(3);
  });

  it.each([
    ['Gray 6 notes on white', C.gray6, C.white],
    ['Gray 6 notes on Gray 1', C.gray6, C.gray1],
    ['Purple Primary statistics on white', C.purplePrimary, C.white],
    [
      'Purple Primary overlines on Purple Light',
      C.purplePrimary,
      C.purpleLight,
    ],
    ['map tooltip', C.white, C.blueDark],
    ['Purple Dark headings on white', C.purpleDark, C.white],
    ['overline labels on white', C.gray6, C.white],
    ['DC callout label', C.gray8, C.white],
  ])('%s meets 4.5:1', (_, fg, bg) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });

  it.each([['national reference line on white', C.gray8, C.white]])(
    '%s meets 3:1',
    (_, fg, bg) => {
      expect(contrast(fg, bg)).toBeGreaterThanOrEqual(3);
    },
  );
});
