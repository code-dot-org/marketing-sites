import Box from '@mui/material/Box';
import type {ReactNode} from 'react';

import Badge from '@/components/contentful/badge/Badge';
import {Paragraph} from '@/components/dataDisplay/brandComponents';
import type {ValueFormat} from '@/components/dataDisplay/chart/format';
import RankedBars from '@/components/dataDisplay/chart/RankedBars';
import FlexColumns from '@/components/dataDisplay/layout/FlexColumns';

import {
  bandFill,
  HIGHLIGHT_OUTLINE,
  METRIC_COLORS,
  NATIONAL_MARKER_COLOR,
  NOT_REPORTED,
  SCORE_BANDS,
} from '../../constants';
import {formatRank, type RankRow, type StateModel} from '../../readReport';
import {PanelHeading, ReportPanel} from '../common';

export const nationalRankingsTitle = (name: string) =>
  `Where ${name} Ranks Nationally`;

/** The score band colors and the national-average line, as a list. */
export function BandLegend({size = 'default'}: {size?: 'default' | 'print'}) {
  return (
    <Box
      component="ul"
      aria-label="Chart key"
      sx={{
        listStyle: 'none',
        p: 0,
        m: 0,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: size === 'print' ? undefined : 'center',
        columnGap: 3,
        rowGap: 1,
      }}
    >
      {/* Every chart's bars take the state's score band, so say so. */}
      <Box component="li">
        <Paragraph
          visualAppearance={size === 'print' ? 'text-xs' : 'text-sm'}
          isStrong
          removeMarginBottom
        >
          Index score:
        </Paragraph>
      </Box>
      {SCORE_BANDS.map(item => (
        <Box
          component="li"
          key={item.band}
          sx={{display: 'flex', alignItems: 'center', gap: 1}}
        >
          <Box
            aria-hidden
            sx={{
              width: 12,
              height: 12,
              borderRadius: '2px',
              background: item.fill,
            }}
          />
          <Paragraph
            visualAppearance={size === 'print' ? 'text-xs' : 'text-sm'}
            removeMarginBottom
          >
            {item.label}
          </Paragraph>
        </Box>
      ))}
      <Box component="li" sx={{display: 'flex', alignItems: 'center', gap: 1}}>
        <Box
          aria-hidden
          sx={{width: 16, borderTop: `2px dashed ${NATIONAL_MARKER_COLOR}`}}
        />
        <Paragraph
          visualAppearance={size === 'print' ? 'text-xs' : 'text-sm'}
          removeMarginBottom
        >
          National average
        </Paragraph>
      </Box>
    </Box>
  );
}

function Chart({
  heading,
  rank,
  national,
  referenceValue,
  rows,
  postal,
  valueHeading,
  valueFormat,
  interactive,
  size,
  width,
  rightMargin,
  color,
  bare = false,
}: {
  heading: string;
  rank: number | null;
  national: string | null;
  referenceValue: number | null;
  rows: RankRow[];
  postal: string;
  valueHeading: string;
  valueFormat: ValueFormat;
  interactive: boolean;
  size: 'default' | 'print';
  width?: number;
  rightMargin?: number;
  /** One colour for every bar; else each state's score band. */
  color?: string;
  /** Without its own panel, for charts that share one. */
  bare?: boolean;
}) {
  const content = (
    <>
      <PanelHeading size={size === 'print' ? 'print' : 'small'}>
        {`${heading}: ${rank == null ? NOT_REPORTED : `${formatRank(rank)} nationally`}`}
      </PanelHeading>
      {national && (
        <Box sx={{mb: 1.5}}>
          <Badge
            text={`National average ${national}`}
            color="black"
            size="small"
            appearance="light"
          />
        </Box>
      )}
      <RankedBars
        title={`${heading}: all states, ranked`}
        labelHeading="State"
        valueHeading={valueHeading}
        valueFormat={valueFormat}
        emptyLabel={NOT_REPORTED}
        highlightKey={postal}
        // The state's bar keeps its colour and gets an outline.
        highlightOutline={HIGHLIGHT_OUTLINE}
        reference={{value: referenceValue, label: 'National average'}}
        interactive={interactive}
        size={size}
        width={width}
        rightMargin={rightMargin}
        items={rows.map(r => ({
          key: r.postal,
          label: r.postal,
          value: r.value,
          color: color ?? bandFill(r.band),
        }))}
      />
    </>
  );

  return size === 'print' || bare ? (
    <Box sx={{minWidth: 0}}>{content}</Box>
  ) : (
    <ReportPanel bordered>{content}</ReportPanel>
  );
}

function SharedPanel({
  size,
  children,
}: {
  size: 'default' | 'print';
  children: ReactNode;
}) {
  return size === 'print' ? (
    children
  ) : (
    <ReportPanel bordered>{children}</ReportPanel>
  );
}

/** Three ranked charts with this state highlighted. The caller supplies the h2. */
export default function NationalRankings({
  model,
  size = 'default',
}: {
  model: Pick<StateModel, 'rankings' | 'name' | 'postal'>;
  size?: 'default' | 'print';
}) {
  const {rankings} = model;
  const interactive = size !== 'print';
  const national = rankings.national;

  return (
    <Box sx={{display: 'flex', flexDirection: 'column', gap: 4}}>
      <BandLegend size={size} />
      <Chart
        heading="Digital Fluency Index Score"
        rank={rankings.ranks.score}
        national={national.score == null ? null : national.score.toFixed(1)}
        referenceValue={national.score}
        rows={rankings.score}
        postal={model.postal}
        valueHeading="Score"
        valueFormat={{digits: 1}}
        interactive={interactive}
        size={size}
        width={960}
      />
      {/* One panel for the pair: two panels' padding left the charts too small. */}
      <SharedPanel size={size}>
        <FlexColumns
          columns={{xs: 1, md: 2}}
          columnGap={{xs: 4, md: 6}}
          rowGap={4}
        >
          <Chart
            heading="High School Access"
            rank={rankings.ranks.access}
            national={
              national.access == null ? null : `${Math.round(national.access)}%`
            }
            referenceValue={national.access}
            rows={rankings.access}
            postal={model.postal}
            valueHeading="Access"
            color={METRIC_COLORS.access}
            valueFormat={{digits: 0, suffix: '%'}}
            interactive={interactive}
            size={size}
            // Half-width columns: a narrower design scales rows and labels up.
            width={480}
            rightMargin={8}
            bare
          />
          <Chart
            heading="HS Participation (All Students)"
            rank={rankings.ranks.participation}
            national={
              national.participation == null
                ? null
                : `${national.participation.toFixed(1)}%`
            }
            referenceValue={national.participation}
            rows={rankings.participation}
            postal={model.postal}
            valueHeading="Participation"
            color={METRIC_COLORS.participation}
            valueFormat={{digits: 1, suffix: '%'}}
            interactive={interactive}
            size={size}
            // Half-width columns: a narrower design scales rows and labels up.
            width={480}
            rightMargin={8}
            bare
          />
        </FlexColumns>
      </SharedPanel>
    </Box>
  );
}
