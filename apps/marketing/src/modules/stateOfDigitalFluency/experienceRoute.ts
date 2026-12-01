import {Metadata} from 'next';

import ExperiencePage, {
  generateMetadata as generateExperienceMetadata,
} from '@/app/[brand]/[locale]/[[...paths]]/page';
import {Brand} from '@/config/brand';

type Props = {
  params: Promise<{brand: string; locale: string}>;
  searchParams: Promise<{[key: string]: string | string[] | undefined}>;
};

/**
 * A static route that serves the Studio Experience at one report slug. The
 * sibling [state] segment would otherwise catch it and 404.
 */
export function experienceRoute(slug: string) {
  const paths = ['state-of-digital-fluency', slug];

  const experienceParams = async (params: Props['params']) => {
    const {brand, locale} = await params;
    // The Experience route types `paths` as a string but reads it as segments.
    return {brand: brand as Brand, locale, paths: paths as unknown as string};
  };

  return {
    generateMetadata: ({params, searchParams}: Props): Promise<Metadata> =>
      generateExperienceMetadata({
        params: experienceParams(params),
        searchParams,
      }),
    Page: ({params, searchParams}: Props) =>
      ExperiencePage({params: experienceParams(params), searchParams}),
  };
}
