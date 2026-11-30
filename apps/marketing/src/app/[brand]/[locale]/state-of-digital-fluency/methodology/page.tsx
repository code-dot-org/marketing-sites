import {experienceRoute} from '@/modules/stateOfDigitalFluency/experienceRoute';

/**
 * Fresh for 15 minutes, matching the Experience route. Upstream caches can
 * add to this; see the note in [[...paths]]/page.tsx.
 */
// NOTE: IF UPDATING THIS VALUE, PLEASE ALSO UPDATE THE VALUE IN THE `ViewerResponseCloudFrontFunction` in marketing.yml.erb
export const revalidate = 900;

const route = experienceRoute('methodology');

export async function generateStaticParams() {
  return [];
}

export const generateMetadata = route.generateMetadata;

/** The report's methodology: a Studio Experience page. */
export default route.Page;
