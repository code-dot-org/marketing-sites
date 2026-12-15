import Box from '@mui/material/Box';
import {createTheme} from '@mui/material/styles';
import type {ReactNode} from 'react';

import type {BrandColor} from '@/components/common/colors';
import {SCALE_DISPLAY} from '@/themes/code.org/typography/tokens';

import {CustomText, Paragraph} from '../brandComponents';

// A plain media query (not a theme callback) so server components can pass
// it; the same mobile breakpoint Custom Text steps down at.
const MOBILE = createTheme().breakpoints.down('sm');

export interface StatProps {
  /** A `\n` sets where the label breaks. */
  label: string;
  value: number | null;
  /** Shown as "/{max}" and read as "out of {max}". */
  max?: number;
  unit?: '%';
  digits?: number;
  /** Optional change tag, already formatted (e.g. "+2.1 pts"). */
  delta?: string | null;
  emptyLabel: string;
  /**
   * `medium` (48px) for rows of smaller figures; `responsive` is the default
   * size stepping down to 48px on mobile, like the Studio statistics row;
   * `print` for the printable report.
   */
  size?: 'default' | 'medium' | 'responsive' | 'print';
  /**
   * `centered` follows the Studio "Statistics - centered no subtext"
   * patterns: centred, with an Overline label.
   */
  layout?: 'default' | 'centered';
  /** Statistic color; contrast-switches on dark sections. */
  color?: BrandColor;
  /** Extra content under the label, such as a link. */
  footer?: ReactNode;
  /** A footnote: `marker` follows the label; `id` is the note's element, read as the description. */
  note?: {marker: string; id: string};
}

/**
 * A single figure with its label, built from the Statistic text style and a
 * Paragraph. Shows `emptyLabel` when the value is null.
 */
export default function Stat({
  label,
  value,
  max,
  unit,
  digits = 1,
  delta,
  emptyLabel,
  size = 'default',
  layout = 'default',
  color = 'purplePrimary',
  footer,
  note,
}: StatProps) {
  const isPrint = size === 'print';
  const isCentered = layout === 'centered';
  const fontSize = {
    default: undefined,
    medium: undefined,
    responsive: undefined,
    print: 1.25,
  }[size];
  const formatted =
    value == null ? emptyLabel : `${value.toFixed(digits)}${unit ?? ''}`;
  const mark = note && (
    <Box component="sup" sx={{ml: '0.1em', lineHeight: 0}}>
      {note.marker}
    </Box>
  );
  const accessibleValue =
    value != null && max != null ? `${formatted} out of ${max}` : formatted;

  return (
    <Box
      role="group"
      aria-label={`${label.replace(/\n/g, ' ')}: ${accessibleValue}`}
      aria-describedby={note?.id}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minWidth: 0,
        textAlign: isCentered ? 'center' : undefined,
      }}
    >
      {/* The group's name reads the figure once. */}
      <Box
        aria-hidden
        sx={
          size === 'responsive'
            ? {
                [MOBILE]: {
                  '& .stat-value': {fontSize: SCALE_DISPLAY.lg.fontSize},
                },
              }
            : undefined
        }
      >
        {value == null ? (
          <Paragraph
            visualAppearance={isPrint ? 'text-sm' : 'text-lg'}
            isItalic
            color="gray6"
            removeMarginBottom
          >
            {emptyLabel}
          </Paragraph>
        ) : (
          <CustomText
            type="statistic"
            htmlTag="p"
            className="stat-value"
            color={color}
            textSize={size === 'medium' ? 'lg' : undefined}
            fontSize={fontSize}
            lineHeight={isCentered ? 1 : fontSize ? 1.2 : undefined}
            removeMarginBottom
          >
            {formatted}
            {max != null && (
              <Box component="span" sx={{fontSize: '0.5em'}}>
                /{max}
              </Box>
            )}
          </CustomText>
        )}
        {isCentered ? (
          <Box sx={{mt: 1, whiteSpace: 'pre-line'}}>
            <CustomText type="overline" htmlTag="p" removeMarginBottom>
              {label}
              {mark}
            </CustomText>
          </Box>
        ) : (
          <Paragraph
            visualAppearance={isPrint ? 'text-xs' : 'text-sm'}
            removeMarginBottom
            sx={{whiteSpace: 'pre-line'}}
          >
            {label}
            {mark}
          </Paragraph>
        )}
      </Box>
      {delta && (
        <Paragraph visualAppearance="text-xs" isStrong removeMarginBottom>
          {delta}
        </Paragraph>
      )}
      {footer}
    </Box>
  );
}
