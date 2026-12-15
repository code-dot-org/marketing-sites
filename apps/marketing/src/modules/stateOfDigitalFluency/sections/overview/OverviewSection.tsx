import Box from '@mui/material/Box';

import {Button} from '@/components/dataDisplay/brandComponents';
import UsMap from '@/components/dataDisplay/map/UsMap';
import Stat from '@/components/dataDisplay/stat/Stat';
import StatGroup from '@/components/dataDisplay/stat/StatGroup';
import type {FileDownloadEntry} from '@/types/contentful/entries/FileDownload';

import {
  ACCESS_CAVEAT,
  bandFill,
  NATIONAL_SUMMARY_LABEL,
  NOT_REPORTED,
  OVERVIEW_INTRO,
  PARTICIPATION_CAVEAT,
  SCORE_BANDS,
} from '../../constants';
import {
  MAP_ANCHOR,
  methodologyPath,
  reportDataPath,
  statePath,
} from '../../paths';
import {
  formatPercent,
  formatRank,
  formatScore,
  type OverviewModel,
} from '../../readReport';
import {ReportFooter, ReportHero, ReportSection} from '../common';

import OverviewAcknowledgments from './OverviewAcknowledgments';
import OverviewDownloads from './OverviewDownloads';
import OverviewMapPanel, {type PanelState} from './OverviewMapPanel';
import OverviewNational from './OverviewNational';
import OverviewRankings from './OverviewRankings';

const ACCESS_NOTE_ID = 'sodf-access-note';
const PARTICIPATION_NOTE_ID = 'sodf-participation-note';

const OVERVIEW = [
  OVERVIEW_INTRO,
  'Find your state on the map to see its full profile.',
];

/** The Studio statistics row: default size, LG on mobile. */
const statStyle = {
  layout: 'centered',
  size: 'responsive',
  emptyLabel: NOT_REPORTED,
} as const;

const bandLabel = (band: string | null) =>
  SCORE_BANDS.find(b => b.band === band)?.label ?? NOT_REPORTED;

const bothGender = (g: {female: number | null; male: number | null} | null) =>
  g && g.female != null && g.male != null
    ? {female: g.female, male: g.male}
    : null;

/** The overview page: national figures and the score map. */
export default function OverviewSection({
  model,
  locale,
  nationalSummaryUrl = null,
  pastReports = [],
}: {
  model: OverviewModel;
  locale: string;
  /** Marketing's national PDF; the download button shows once it's set. */
  nationalSummaryUrl?: string | null;
  /** File Download entries for the past reports dropdown. */
  pastReports?: FileDownloadEntry[];
}) {
  const {stats} = model;

  const map = (
    <UsMap
      title="Digital Fluency Index Score by state"
      emptyLabel={NOT_REPORTED}
      // Each band's state count lives here, not in the stats row.
      legend={SCORE_BANDS.map(b => {
        const count = stats.bandCounts[b.band];
        return {
          label: b.label,
          detail: `${count} ${count === 1 ? 'state' : 'states'}`,
          fill: b.fill,
        };
      })}
      tableColumns={[
        {key: 'name', label: 'State'},
        {key: 'score', label: 'Score', numeric: true},
        {key: 'band', label: 'Score band'},
      ]}
      regions={model.regions.map(r => ({
        code: r.postal,
        name: r.name,
        label: `${r.name}, score ${formatScore(r.total)}, ${bandLabel(r.band)}`,
        fill: r.band ? bandFill(r.band) : null,
        href: statePath(r.slug, locale),
        cells: {
          name: r.name,
          score: formatScore(r.total),
          band: bandLabel(r.band),
        },
      }))}
    />
  );

  return (
    <>
      <ReportHero
        title="The State of Digital Fluency"
        titleColor="purpleDark"
        subtitle={OVERVIEW}
        subtitleMaxWidth={[680, 600]}
        centered
        primaryAction={{href: `#${MAP_ANCHOR}`, label: 'Live data by state'}}
        secondaryAction={
          nationalSummaryUrl
            ? {
                href: nationalSummaryUrl,
                label: NATIONAL_SUMMARY_LABEL,
                icon: 'download',
                newTab: true,
                trackDownload: true,
              }
            : undefined
        }
      />

      <ReportSection
        label="National summary"
        background="purpleDark"
        padding="m"
      >
        {/* Narrowed so three stats sit evenly spaced, not at the edges. */}
        <Box sx={{width: '100%', maxWidth: 960, mx: 'auto'}}>
          <StatGroup label="National averages" spread>
            <Stat
              label={'Avg Digital Fluency\nIndex Score'}
              value={stats.averageScore}
              {...statStyle}
            />
            <Stat
              label={'Avg HS\nAccess'}
              value={stats.access}
              unit="%"
              digits={0}
              note={{marker: '*', id: ACCESS_NOTE_ID}}
              {...statStyle}
            />
            <Stat
              label={'Avg HS\nParticipation'}
              value={stats.participation}
              unit="%"
              note={{marker: '†', id: PARTICIPATION_NOTE_ID}}
              {...statStyle}
            />
          </StatGroup>
        </Box>
      </ReportSection>

      <ReportSection
        id={MAP_ANCHOR}
        title="Digital Fluency Index Map"
        titleColor="purpleDark"
        intro="Hover over a state for details. Select a state to open its profile."
        introSize="regular"
        centerHeader
      >
        <OverviewMapPanel
          map={map}
          footer={
            <Box sx={{display: 'flex', flexWrap: 'wrap', gap: 2}}>
              <Button
                color="purple"
                type="primary"
                href={reportDataPath(locale)}
                text="View the report data"
                iconRightName="angle-right"
              />
              <Button
                color="purple"
                type="secondary"
                href={methodologyPath(locale)}
                text="How the score works"
                iconRightName="angle-right"
              />
            </Box>
          }
          national={{
            name: 'National Average',
            score:
              stats.averageScore == null
                ? NOT_REPORTED
                : `${formatScore(stats.averageScore)} / 100`,
            access: formatPercent(stats.access, 0),
            participation: formatPercent(stats.participation),
            gender: bothGender(model.nationalGender),
          }}
          tooltips={Object.fromEntries(
            model.regions.map(r => [
              r.postal,
              {title: r.name, detail: `Score ${formatScore(r.total)}`},
            ]),
          )}
          states={Object.fromEntries(
            model.regions.map(r => [
              r.postal,
              {
                name: r.name,
                score:
                  r.total == null
                    ? NOT_REPORTED
                    : `${formatScore(r.total)} / 100`,
                rank: formatRank(r.ranks.score),
                access: formatPercent(r.access, 0),
                participation: formatPercent(r.participation),
                gender: bothGender(r.gender),
              } satisfies PanelState,
            ]),
          )}
        />
      </ReportSection>

      <OverviewNational
        national={model.national}
        stats={stats}
        stateCount={model.stateCount}
      />

      <OverviewRankings rankings={model.rankings} locale={locale} />

      <ReportFooter dataAsOf={model.dataAsOf} divider={false} />

      <OverviewDownloads
        nationalSummaryUrl={nationalSummaryUrl}
        pastReports={pastReports}
      />

      <OverviewAcknowledgments
        notes={[
          {id: ACCESS_NOTE_ID, marker: '*', text: ACCESS_CAVEAT},
          {id: PARTICIPATION_NOTE_ID, marker: '†', text: PARTICIPATION_CAVEAT},
        ]}
        methodologyHref={methodologyPath(locale)}
      />
    </>
  );
}
