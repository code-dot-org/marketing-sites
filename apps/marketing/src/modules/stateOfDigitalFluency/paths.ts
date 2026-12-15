/** The report's base path. The only place it is defined. */
export const REPORT_BASE_PATH = '/state-of-digital-fluency';

/** In-page anchors on the overview. */
export const MAP_ANCHOR = 'map';
export const RANKINGS_ANCHOR = 'rankings';

// Links carry no locale prefix; the site routes bare paths to the reader's locale.
export const overviewPath = () => REPORT_BASE_PATH;

export const statePath = (slug: string) => `${REPORT_BASE_PATH}/${slug}`;

export const printPath = (slug: string) => `${REPORT_BASE_PATH}/${slug}/report`;

export const methodologyPath = () => `${REPORT_BASE_PATH}/methodology`;

export const reportDataPath = () => `${REPORT_BASE_PATH}/report-data`;
