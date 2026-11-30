import ExperiencePage, {
  generateMetadata as experienceMetadata,
} from '@/app/[brand]/[locale]/[[...paths]]/page';
import {Brand} from '@/config/brand';

import * as methodology from '../methodology/page';
import * as reportData from '../report-data/page';

jest.mock('@/app/[brand]/[locale]/[[...paths]]/page', () => ({
  __esModule: true,
  default: jest.fn(async () => 'experience'),
  generateMetadata: jest.fn(async () => ({title: 'Experience'})),
}));

const props = () => ({
  params: Promise.resolve({brand: Brand.CODE_DOT_ORG, locale: 'fr-FR'}),
  searchParams: Promise.resolve({}),
});

describe.each([
  ['methodology', methodology],
  ['report-data', reportData],
])('%s route', (slug, route) => {
  const paths = ['state-of-digital-fluency', slug];

  beforeEach(() => jest.clearAllMocks());

  it('revalidates every 15 minutes', () => {
    expect(route.revalidate).toBe(900);
  });

  it('serves the Experience at the fixed slug', async () => {
    await expect(route.default(props())).resolves.toBe('experience');

    const {params} = (ExperiencePage as jest.Mock).mock.calls[0][0];
    await expect(params).resolves.toEqual({
      brand: Brand.CODE_DOT_ORG,
      locale: 'fr-FR',
      paths,
    });
  });

  it('uses the Experience metadata for the same slug', async () => {
    await expect(route.generateMetadata(props())).resolves.toEqual({
      title: 'Experience',
    });
    const {params} = (experienceMetadata as jest.Mock).mock.calls[0][0];
    await expect(params).resolves.toMatchObject({paths});
  });
});
