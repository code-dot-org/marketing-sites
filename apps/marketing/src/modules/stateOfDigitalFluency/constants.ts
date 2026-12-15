import type {BadgeColor} from '@/components/contentful/badge/Badge';
import {CODEAI, codeaiVar} from '@/components/dataDisplay/codeaiColors';

import type {PolicyKey, ScoreBand, Tier} from './types';

/** The single `reportData` entry this report reads. */
export const REPORT_ENTRY_ID = 'state-of-digital-fluency';

export const REPORT_TITLE = 'The State of Digital Fluency';

/**
 * The File Download entry that holds marketing's national summary PDF. The
 * overview's download button appears once a file or URL is attached to it.
 */
export const NATIONAL_SUMMARY_ENTRY_ID = '3rfxpNTqfQfWXAlO6FVoYv';

/** The List of File Download entries behind the overview's past reports dropdown. */
export const PAST_REPORTS_LIST_ENTRY_ID = 'kmjadsTbLQtuZvoWUvypa';

/** The national summary PDF is a fixed yearly snapshot; the state pages carry live data. */
export const NATIONAL_SUMMARY_LABEL = '2026 National Summary Report';

/** The heroes' description of the report. Draft copy for review; the Policy team may replace it. */
export const OVERVIEW_INTRO =
  "The State of Digital Fluency measures how well each state prepares students for a world shaped by computing and AI. Every state's Digital Fluency Index Score combines its Digital Sciences policies with high school access, participation, momentum and leadership.";

export const NOT_REPORTED = 'Not reported';

/** Policy team's published disclosures, verbatim; each ends with a link to the methodology. */
export const ACCESS_CAVEAT =
  "Access reflects CodeAI's 2026 course definitions, which include AI and cybersecurity courses and no longer require a minimum 20-hour coding seat-time. The school exclusion list was also updated this cycle to remove categories of non-schools (primarily juvenile detention centers and alternative learning centers) that had been counted in prior years.";
export const PARTICIPATION_CAVEAT =
  'Participation is based on the most recent data each state reported for each cycle; some states report a year behind. The set of reporting states varies year to year (37, 38, 40, 41, 42, and 40 reporting states for 2021 through 2026, respectively).';

/** Shown in place of participation figures for states that did not report this cycle. */
export const noParticipationStatement = (postal: string, name: string) =>
  `${postal === 'DC' ? 'The District of Columbia' : name} did not provide student-level participation data for this report cycle.`;

/** How the Digital Fluency Index Score adds up. */
export const SCORE_FORMULA =
  'Policy (45) + Access Availability (12) + Participation (18) + Momentum (15) + Leadership (10)';

export const POLICY_KEYS: PolicyKey[] = [
  'plan_guidance',
  'standards',
  'sea_position',
  'data_reporting',
  'diploma_req',
  'counts_grad',
  'require_offer',
  'pd_funding',
  'credentialing',
  'preservice',
];

export const POLICY_GROUPS: {label: string; keys: PolicyKey[]}[] = [
  {
    label: 'System Levers',
    keys: ['plan_guidance', 'standards', 'sea_position', 'data_reporting'],
  },
  {
    label: 'Student Experiences',
    keys: ['diploma_req', 'counts_grad', 'require_offer'],
  },
  {
    label: 'Teacher Supports',
    keys: ['pd_funding', 'credentialing', 'preservice'],
  },
];

export const POLICY_LABELS: Record<PolicyKey, string> = {
  plan_guidance: 'Statewide Plan & School Guidance',
  standards: 'K-12 Digital Science Standards',
  sea_position: 'Dedicated Digital Science SEA Position',
  data_reporting: 'Data, Reporting & Accountability',
  diploma_req: 'Digital Science Diploma Requirement',
  counts_grad: 'Digital Sciences Count Toward Grad Req',
  require_offer: 'Require HS to Offer Digital Sciences',
  pd_funding: 'Teacher Professional Learning Funding',
  credentialing: 'Credentialing & Recognition for Educators',
  preservice: 'Preservice Teacher Programs',
};

export const TIER_LABELS: Record<Tier, string> = {
  no: 'No Policy',
  in_progress: 'In Progress',
  historic: 'Historic',
  emerging: 'Emerging',
  developing: 'Developing',
  transformative: 'Transformative',
};

/** Graphics for states with no value. */
export const NOT_SCORED_COLOR = CODEAI.gray3;

/** The national-average reference line on charts. */
export const NATIONAL_MARKER_COLOR = CODEAI.gray8;

/*
 * The brand has four purples; the five bands add two in-between shades on the
 * brand's own purple gradient: a step darker than Light (a quarter of the way
 * to Mid, so it stands off white and the bar tracks), and halfway from Mid to
 * Primary.
 */
const PURPLE_LIGHT_MID = '#D6D3F4';
const PURPLE_MID_PRIMARY = '#7C75DC';

export interface ScoreBandStyle {
  band: ScoreBand;
  /** Lowest score in the band. A score on a boundary goes in the higher band. */
  min: number;
  label: string;
  fill: string;
  /** Text on the fill (4.5:1). */
  text: string;
}

/** The Digital Fluency Index Score bands, lightest to darkest. */
export const SCORE_BANDS: ScoreBandStyle[] = [
  {
    band: '0-20',
    min: 0,
    label: '0 – 20',
    fill: PURPLE_LIGHT_MID,
    text: CODEAI.black,
  },
  {
    band: '20-40',
    min: 20,
    label: '20 – 40',
    fill: CODEAI.purpleMid,
    text: CODEAI.black,
  },
  {
    band: '40-60',
    min: 40,
    label: '40 – 60',
    fill: PURPLE_MID_PRIMARY,
    text: CODEAI.black,
  },
  {
    band: '60-80',
    min: 60,
    label: '60 – 80',
    fill: CODEAI.purplePrimary,
    text: CODEAI.white,
  },
  {
    band: '80-100',
    min: 80,
    label: '80 – 100',
    fill: CODEAI.purpleDark,
    text: CODEAI.white,
  },
];

/** The band a score falls in; null when there is no score. */
export const scoreBand = (total: number | null): ScoreBandStyle | null =>
  total == null
    ? null
    : ([...SCORE_BANDS].reverse().find(b => total >= b.min) ?? SCORE_BANDS[0]);

/** A band's bar or map fill; grey when the state has no score. */
export const bandFill = (band: ScoreBand | null) =>
  SCORE_BANDS.find(b => b.band === band)?.fill ?? NOT_SCORED_COLOR;

/** The Badge color per policy tier (light appearance: dark text on a light fill). */
export const TIER_BADGES: Record<Tier, BadgeColor> = {
  no: 'black',
  in_progress: 'pink',
  historic: 'black',
  emerging: 'orange',
  developing: 'blue',
  transformative: 'purple',
};

/** How many of the five bar segments each tier fills, and with which colour. */
export const TIER_SEGMENTS: Record<Tier, (string | null)[]> = {
  no: [null, null, null, null, null],
  in_progress: [
    `repeating-linear-gradient(45deg, ${codeaiVar('orangePrimary')} 0, ${codeaiVar('orangePrimary')} 3px, ${codeaiVar('orangeLight')} 3px, ${codeaiVar('orangeLight')} 6px)`,
    null,
    null,
    null,
    null,
  ],
  historic: [codeaiVar('purpleMid'), null, null, null, null],
  emerging: [
    codeaiVar('purpleMid'),
    codeaiVar('orangePrimary'),
    null,
    null,
    null,
  ],
  developing: [
    codeaiVar('purpleMid'),
    codeaiVar('orangePrimary'),
    codeaiVar('bluePrimary'),
    null,
    null,
  ],
  transformative: [
    codeaiVar('purpleMid'),
    codeaiVar('orangePrimary'),
    codeaiVar('bluePrimary'),
    codeaiVar('purplePrimary'),
    codeaiVar('purplePrimary'),
  ],
};

/**
 * The access and participation rankings: one colour per chart, not the score
 * band. On a state's profile and report its own bar gets a black outline.
 */
export const METRIC_COLORS = {
  access: CODEAI.orangePrimary,
  participation: CODEAI.bluePrimary,
} as const;

/** The outline on a state's own bar in every ranking chart. */
export const HIGHLIGHT_OUTLINE = CODEAI.black;

/** Gender colours: women blue, men orange, other purple. */
export const GENDER_COLORS = {
  female: CODEAI.bluePrimary,
  male: CODEAI.orangePrimary,
  other: CODEAI.purplePrimary,
} as const;

export interface Jurisdiction {
  postal: string;
  name: string;
  slug: string;
}

const JURISDICTION_NAMES: [string, string][] = [
  ['AL', 'Alabama'],
  ['AK', 'Alaska'],
  ['AZ', 'Arizona'],
  ['AR', 'Arkansas'],
  ['CA', 'California'],
  ['CO', 'Colorado'],
  ['CT', 'Connecticut'],
  ['DE', 'Delaware'],
  ['DC', 'District of Columbia'],
  ['FL', 'Florida'],
  ['GA', 'Georgia'],
  ['HI', 'Hawaii'],
  ['ID', 'Idaho'],
  ['IL', 'Illinois'],
  ['IN', 'Indiana'],
  ['IA', 'Iowa'],
  ['KS', 'Kansas'],
  ['KY', 'Kentucky'],
  ['LA', 'Louisiana'],
  ['ME', 'Maine'],
  ['MD', 'Maryland'],
  ['MA', 'Massachusetts'],
  ['MI', 'Michigan'],
  ['MN', 'Minnesota'],
  ['MS', 'Mississippi'],
  ['MO', 'Missouri'],
  ['MT', 'Montana'],
  ['NE', 'Nebraska'],
  ['NV', 'Nevada'],
  ['NH', 'New Hampshire'],
  ['NJ', 'New Jersey'],
  ['NM', 'New Mexico'],
  ['NY', 'New York'],
  ['NC', 'North Carolina'],
  ['ND', 'North Dakota'],
  ['OH', 'Ohio'],
  ['OK', 'Oklahoma'],
  ['OR', 'Oregon'],
  ['PA', 'Pennsylvania'],
  ['RI', 'Rhode Island'],
  ['SC', 'South Carolina'],
  ['SD', 'South Dakota'],
  ['TN', 'Tennessee'],
  ['TX', 'Texas'],
  ['UT', 'Utah'],
  ['VT', 'Vermont'],
  ['VA', 'Virginia'],
  ['WA', 'Washington'],
  ['WV', 'West Virginia'],
  ['WI', 'Wisconsin'],
  ['WY', 'Wyoming'],
];

/** The 50 states and DC. The URL slug is the lowercase postal code. */
export const JURISDICTIONS: Jurisdiction[] = JURISDICTION_NAMES.map(
  ([postal, name]) => ({postal, name, slug: postal.toLowerCase()}),
);

export const JURISDICTION_BY_SLUG = new Map(
  JURISDICTIONS.map(j => [j.slug, j]),
);

/**
 * The prototype's static highlight cards (report.html page 7 and
 * national.html), unchanged. Not in the sheet; see the plan's Policy team
 * checklist.
 */
export const HIGHLIGHTS = [
  {
    state: 'Louisiana',
    tag: 'AI Guidance',
    headline: 'Board Resolution Paves the Way',
    body: 'After launching AI guidance in 2024, the state is responding to national and state AI executive orders. A board resolution on AI has paved the way for strategic planning and statewide coordination.',
  },
  {
    state: 'North Carolina',
    tag: 'Professional Learning',
    headline: 'Teacher Leaders Drive Implementation',
    body: 'State guidance emphasizes the technical aspects of AI literacy, including designing AI solutions. The state trained 63 educators from 35 districts to lead schoolwide AI initiatives.',
  },
  {
    state: 'West Virginia',
    tag: 'Graduation Requirement',
    headline: 'First State to Name AI in Grad Rule',
    body: 'The only state to adopt a CS graduation requirement in 2025, WV will also allow at least one foundational AI course to count. Its Department of Education is also among the few with a dedicated Digital Sciences coordinator.',
  },
  {
    state: 'Tennessee',
    tag: 'Equity',
    headline: 'Women Now 42% of CS Enrollment',
    body: 'In its third year of implementing a CS graduation requirement, CS access and participation have grown rapidly, with young women now comprising 42% of CS course enrollment.',
  },
];
