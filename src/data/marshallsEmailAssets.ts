// Email and content-block assets for the Marshalls e-commerce work.
//
// This list was previously a literal inside EmailAssetsGrid, wrapped in an async
// effect that never awaited anything. It is static data, so it lives here and is
// read directly.

import { getAssetPath } from '../utils/assetUtils';

const ECOMM =
  '/pictures/portfolio-content_spring2026/02_DESIGN/01_MARSHALLS/02_ECOMM/email_assets';

export interface EmailAsset {
  folderName: string;
  approvedImage: string;
  allImages: string[];
  cbImage?: string;
}

/**
 * @param folder      Campaign folder name, which also prefixes its image files.
 * @param approved    Filename of the approved design.
 * @param variants    Suffixes of the exploration files, appended to the folder name.
 * @param contentBlock Filename in the shared CB folder, if the campaign has one.
 */
const campaign = (
  folder: string,
  approved: string,
  variants: string[] = [],
  contentBlock?: string
): EmailAsset => {
  const inFolder = (file: string) => getAssetPath(`${ECOMM}/EM/${folder}/${file}`);

  return {
    folderName: folder,
    approvedImage: inFolder(approved),
    allImages: [inFolder(approved), ...variants.map(v => inFolder(`${folder}${v}`))],
    ...(contentBlock ? { cbImage: getAssetPath(`${ECOMM}/CB/${contentBlock}`) } : {})
  };
};

export const emailAssets: EmailAsset[] = [
  campaign(
    'Dresses_EMM_Newness_2208560',
    'APPROVED.jpg',
    ['-1.jpg', '-2.jpg'],
    'CB_NewArrivals.jpg'
  ),
  campaign(
    'Dresses_EMM_Volume_2219550',
    'APPROVED.jpg',
    ['-1.gif', '-2.jpg'],
    'CB_Denim.jpg'
  ),
  campaign(
    'NAA_EME_Cinco_de_Mayo_2197778',
    'APPROVED.jpg',
    ['-1.jpg', '-2.jpg'],
    'CB_OutdoorHome.jpg'
  ),
  campaign('TJXR_EA_EME_Summer_TL_V2_2197916', 'APPROVED.jpg'),
  campaign(
    'NA_EMM_Easter_2180600',
    'APPROVED.gif',
    ['-1.gif', '-2.gif', '-3.gif'],
    'CB_FamilySwim.jpg'
  ),
  campaign(
    'NA_EMM_KentuckyDerby_2189878',
    'APPROVED.gif',
    ['-1.gif', '-2.gif', '-3.jpg'],
    'CB_SummerGetaway.jpg'
  ),
  campaign(
    'Food_EMIS_Quality_2223050',
    'APPROVED.gif',
    ['-1.jpg', '-2.jpg', '-3.gif', '-4.gif'],
    'CB_MothersDay.jpg'
  ),
  campaign('NA_EMM_MD_2208450', 'APPROVED.gif'),
  campaign('NA_EMM_Newness_2229700', 'APPROVED.gif', [' - 1.gif', ' - 2.gif', ' - 5.gif']),
  campaign(
    'TA_EME_Summer_TL_V2_2171338',
    'APPROVED.jpg',
    [],
    'CB_Food.gif'
  )
];

/** One frame in a campaign's row of options: an image, or a looping video
    where the original GIF is too heavy to show inline. */
export interface EmailFrame {
  src: string;
  video?: boolean;
}

export interface EmailCampaign {
  name: string;
  /** Earlier layouts, in the order they were made. */
  options: EmailFrame[];
  approved: EmailFrame;
}

const em = (folder: string, file: string, video = false): EmailFrame => ({
  src: getAssetPath(`${ECOMM}/EM/${folder}/${file}`),
  ...(video ? { video } : {})
});

/**
 * The campaigns on the Marshalls case study, each shown as a row: the options
 * first, the approved email last. Campaigns with only an approved file are
 * left out of the rows and listed in APPROVED_ONLY.
 */
export const emailCampaigns: EmailCampaign[] = [
  {
    name: 'New dresses for summer',
    options: [
      em('Dresses_EMM_Newness_2208560', 'Dresses_EMM_Newness_2208560-1.jpg'),
      em('Dresses_EMM_Newness_2208560', 'Dresses_EMM_Newness_2208560-2.jpg')
    ],
    approved: em('Dresses_EMM_Newness_2208560', 'APPROVED.jpg')
  },
  {
    name: 'Long weekend dresses',
    options: [
      // The original -1.gif is 69 MB; this is the same animation as MP4.
      em('Dresses_EMM_Volume_2219550', 'Dresses_EMM_Volume_2219550-1.mp4', true),
      em('Dresses_EMM_Volume_2219550', 'Dresses_EMM_Volume_2219550-2.jpg')
    ],
    approved: em('Dresses_EMM_Volume_2219550', 'APPROVED.jpg')
  },
  {
    name: 'Easter',
    options: [
      em('NA_EMM_Easter_2180600', 'NA_EMM_Easter_2180600-1.gif'),
      em('NA_EMM_Easter_2180600', 'NA_EMM_Easter_2180600-2.gif'),
      em('NA_EMM_Easter_2180600', 'NA_EMM_Easter_2180600-3.gif')
    ],
    approved: em('NA_EMM_Easter_2180600', 'APPROVED.gif')
  },
  {
    name: 'Kentucky Derby',
    options: [
      em('NA_EMM_KentuckyDerby_2189878', 'NA_EMM_KentuckyDerby_2189878-1.gif'),
      em('NA_EMM_KentuckyDerby_2189878', 'NA_EMM_KentuckyDerby_2189878-2.gif'),
      em('NA_EMM_KentuckyDerby_2189878', 'NA_EMM_KentuckyDerby_2189878-3.jpg')
    ],
    approved: em('NA_EMM_KentuckyDerby_2189878', 'APPROVED.gif')
  },
  {
    name: 'Favorite foods',
    options: [
      em('Food_EMIS_Quality_2223050', 'Food_EMIS_Quality_2223050-1.jpg'),
      em('Food_EMIS_Quality_2223050', 'Food_EMIS_Quality_2223050-2.jpg'),
      em('Food_EMIS_Quality_2223050', 'Food_EMIS_Quality_2223050-3.gif'),
      em('Food_EMIS_Quality_2223050', 'Food_EMIS_Quality_2223050-4.gif')
    ],
    approved: em('Food_EMIS_Quality_2223050', 'APPROVED.gif')
  },
  {
    name: 'New arrivals',
    options: [
      em('NA_EMM_Newness_2229700', 'NA_EMM_Newness_2229700 - 1.gif'),
      em('NA_EMM_Newness_2229700', 'NA_EMM_Newness_2229700 - 2.gif'),
      em('NA_EMM_Newness_2229700', 'NA_EMM_Newness_2229700 - 5.gif')
    ],
    approved: em('NA_EMM_Newness_2229700', 'APPROVED.gif')
  },
  {
    name: 'Cinco de Mayo',
    options: [
      em('NAA_EME_Cinco_de_Mayo_2197778', 'NAA_EME_Cinco_de_Mayo_2197778-1.jpg'),
      em('NAA_EME_Cinco_de_Mayo_2197778', 'NAA_EME_Cinco_de_Mayo_2197778-2.jpg')
    ],
    approved: em('NAA_EME_Cinco_de_Mayo_2197778', 'APPROVED.jpg')
  }
];

/** Approved emails with no earlier options on file, shown together. */
export const APPROVED_ONLY: EmailFrame[] = [
  em('NA_EMM_MD_2208450', 'APPROVED.gif'),
  em('TJXR_EA_EME_Summer_TL_V2_2197916', 'APPROVED.jpg'),
  em('TA_EME_Summer_TL_V2_2171338', 'APPROVED.jpg')
];

/** Content blocks, the smaller modules that sit inside emails and on site. */
export const CONTENT_BLOCKS: string[] = [
  'CB_NewArrivals.jpg',
  'CB_Denim.jpg',
  'CB_OutdoorHome.jpg',
  'CB_FamilySwim.jpg',
  'CB_SummerGetaway.jpg',
  'CB_MothersDay.jpg',
  'CB_Food.gif'
].map(f => getAssetPath(`${ECOMM}/CB/${f}`));
