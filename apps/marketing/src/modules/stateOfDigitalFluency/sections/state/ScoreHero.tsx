import Box from '@mui/material/Box';

import {SectionBackgroundProvider} from '@/components/contentful/section/SectionBackgroundContext';
import {
  CustomText,
  Heading,
  Link,
  Paragraph,
  Section,
} from '@/components/dataDisplay/brandComponents';
import {codeaiVar} from '@/components/dataDisplay/codeaiColors';
import FlexColumns from '@/components/dataDisplay/layout/FlexColumns';
import Stat from '@/components/dataDisplay/stat/Stat';
import StatGroup from '@/components/dataDisplay/stat/StatGroup';
import {codeaiRadius} from '@/themes/code.org/constants/radius';

import {NOT_REPORTED} from '../../constants';
import {formatChange, formatScore, type StateModel} from '../../readReport';

const COMPONENTS: {
  key: keyof StateModel['score'];
  label: string;
  max: number;
}[] = [
  {key: 'policy', label: 'Policy Maturity', max: 45},
  {key: 'access', label: 'Access Availability', max: 12},
  {key: 'participation', label: 'Participation', max: 18},
  {key: 'momentum', label: 'Momentum', max: 15},
  {key: 'leadership', label: 'Leadership', max: 10},
];

/** Screen layout: header beside the score, then the components in a row. */
function ScoreContentScreen({
  score,
  reportDataHref,
  methodologyHref,
}: {
  score: StateModel['score'];
  reportDataHref: string;
  methodologyHref: string;
}) {
  const change = formatChange(score.change, ' pts');

  return (
    <Box
      component="section"
      aria-labelledby="sodf-score-heading"
      sx={{display: 'flex', flexDirection: 'column', gap: 6}}
    >
      <FlexColumns
        columns={{xs: 1, md: 2}}
        weights={[3, 2]}
        alignItems="center"
      >
        <Box>
          <Heading visualAppearance="heading-xl" removeMarginBottom={false}>
            <span id="sodf-score-heading">Digital Fluency Index Score</span>
          </Heading>
          <Paragraph visualAppearance="text-md" removeMarginBottom={false}>
            Composite index tracking policy maturity, access, participation,
            momentum, and leadership commitment to Digital Sciences.
          </Paragraph>
          <Box sx={{display: 'flex', flexWrap: 'wrap', columnGap: 4}}>
            <Link
              removeMarginBottom
              href={reportDataHref}
              isLinkExternal={false}
              icon="angle-right"
              size="s"
            >
              View the report data
            </Link>
            <Link
              removeMarginBottom
              href={methodologyHref}
              isLinkExternal={false}
              icon="angle-right"
              size="s"
            >
              How the score works
            </Link>
          </Box>
        </Box>
        {/* A white card; the score is Purple Dark for every state. */}
        <Box>
          <Box
            sx={{
              width: 'fit-content',
              mx: 'auto',
              p: 4,
              background: codeaiVar('white'),
              borderRadius: codeaiRadius('md', '10px'),
              textAlign: 'center',
            }}
          >
            <SectionBackgroundProvider value="white">
              {score.total == null ? (
                <Paragraph
                  visualAppearance="text-xl"
                  isItalic
                  removeMarginBottom
                >
                  {NOT_REPORTED}
                </Paragraph>
              ) : (
                <>
                  <CustomText
                    type="statistic"
                    htmlTag="p"
                    color="purpleDark"
                    textSize="2xl"
                    removeMarginBottom
                  >
                    {formatScore(score.total)}
                  </CustomText>
                  <Paragraph
                    visualAppearance="text-md"
                    color="purpleDark"
                    removeMarginBottom
                  >
                    out of 100
                  </Paragraph>
                </>
              )}
              {change && (
                <Paragraph
                  visualAppearance="text-md"
                  color="purpleDark"
                  removeMarginBottom
                  sx={{marginTop: '16px'}}
                >
                  Year over year: <strong>{change}</strong>
                </Paragraph>
              )}
            </SectionBackgroundProvider>
          </Box>
        </Box>
      </FlexColumns>
      <Box>
        <StatGroup label="Score components" columns={5} wideFrom="lg" spread>
          {COMPONENTS.map(c => (
            <Stat
              key={c.key}
              label={c.label}
              value={score[c.key] as number | null}
              max={c.max}
              emptyLabel={NOT_REPORTED}
              layout="centered"
              size="medium"
            />
          ))}
        </StatGroup>
      </Box>
    </Box>
  );
}

/** The score band on the state page, on Purple Dark like the overview's stats. */
export default function ScoreHero({
  score,
  reportDataHref,
  methodologyHref,
}: {
  score: StateModel['score'];
  reportDataHref: string;
  methodologyHref: string;
}) {
  return (
    <Section background="purpleDark" padding="l">
      <ScoreContentScreen
        score={score}
        reportDataHref={reportDataHref}
        methodologyHref={methodologyHref}
      />
    </Section>
  );
}
