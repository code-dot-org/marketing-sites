import Box from '@mui/material/Box';
import {Fragment, type ReactNode} from 'react';

import {
  CustomText,
  Divider,
  Heading,
  Link,
  Paragraph,
  Section,
} from '@/components/dataDisplay/brandComponents';

/** Copied from the 2026 report PDF's "About this report" page. */
const ROWS: {label: string; body: ReactNode[]}[] = [
  {
    label: 'Credits',
    body: [
      <>
        2026&rsquo;s <em>The State of Digital Fluency</em> report was written by
        Veronica Ellis, who also served as project manager, with additional
        support from Katie Finnegan. Anthony Owen provided leadership and
        oversight. Hannah Weissman, Katharine Macys, and Cory Kind supported
        data collection and disaggregation. Thank you to Workiva for support
        with data collection, which helped make this work possible. Members of
        the AI and CS supervisor community and the CodeAI Advocacy team (Rita
        Abdel-Malek, Krista D&rsquo;Amelio, Todd Iverson, Mark Johnson, Julia
        Wynn) helped gather evidence and evaluate state rankings. David Burkett,
        John Strejc, and Anthony Owen guided the design of the new web assets,
        and Mac Russell, Melissa Rocha, and Tori Moecher designed the
        publication and marketing assets.
      </>,
    ],
  },
  {
    label: 'Thank you',
    body: [
      'CodeAI commends the work of state education agencies bringing about transformative experiences for all students, and thanks the individuals and organizations who collaborated to provide data for this report.',
      'Appreciation to all the CodeAI Advocacy Coalition members for helping ensure every student has access to a quality digital science education.',
    ],
  },
];

/** A footnote to a marked figure higher up the page; `id` is its description target. */
export type OverviewNote = {id: string; marker: string; text: string};

/** The overview's closing credits, thanks and footnotes: heading left, rows right. */
export default function OverviewAcknowledgments({
  notes = [],
  methodologyHref,
}: {
  notes?: OverviewNote[];
  methodologyHref: string;
}) {
  const rows = notes.length
    ? [
        ...ROWS,
        {
          label: 'Footnotes',
          body: notes.map(n => (
            <span key={n.id} id={n.id}>
              <span aria-hidden>{n.marker} </span>
              {n.text} See the{' '}
              <Link
                href={methodologyHref}
                isLinkExternal={false}
                inline
                removeMarginBottom
              >
                methodology
              </Link>{' '}
              for details.
            </span>
          )),
        },
      ]
    : ROWS;

  return (
    <Section background="white" padding="l" divider="primary">
      <Box
        component="section"
        aria-label="Acknowledgments"
        sx={{
          display: 'grid',
          gridTemplateColumns: {xs: '1fr', md: 'minmax(0, 500px) 1fr'},
          columnGap: '2rem',
          rowGap: '1rem',
        }}
      >
        <Heading
          visualAppearance="heading-xl"
          color="purpleDark"
          removeMarginBottom
        >
          Acknowledgments
        </Heading>
        <Box sx={{pt: '10px'}}>
          {rows.map(({label, body}, i) => (
            <Fragment key={label}>
              {i > 0 && <Divider margin="m" />}
              <CustomText
                type="overline"
                htmlTag="p"
                color="purplePrimary"
                textSize="lg"
                removeMarginBottom
              >
                {label}
              </CustomText>
              <Box
                sx={{display: 'flex', flexDirection: 'column', gap: 2, mt: 1}}
              >
                {body.map((text, j) => (
                  <Paragraph key={j} removeMarginBottom>
                    {text}
                  </Paragraph>
                ))}
              </Box>
            </Fragment>
          ))}
        </Box>
      </Box>
    </Section>
  );
}
