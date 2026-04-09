// World Inequality Lab — hardcoded because WID API has CORS issues
// Source: Bharti, Chancel, Piketty & Somanchi (2024)
export const INEQUALITY_TIMELINE = {
  years: ['1980', '1985', '1990', '1995', '2000', '2005', '2010', '2015', '2020', '2023'],
  top10: [30, 31, 33, 35, 40, 47, 52, 56, 57, 58],
  bot50: [24, 23, 22, 21, 20, 17, 16, 15, 15, 15],
  source: 'World Inequality Lab WP 2024/09; World Inequality Report 2026',
  sourceUrl: 'https://wid.world/wp-content/uploads/2024/03/WorldInequalityLab_WP2024_09_Income-and-Wealth-Inequality-in-India-1922-2023_Final.pdf',
};

// UNDP HDI fallback values (in case API is down)
export const HDI_FALLBACK = {
  IND: { hdi: 0.644, ihdi: 0.475, gii: 0.490, rank: 134, year: 2023 },
  CHN: { hdi: 0.788, ihdi: 0.623, gii: 0.192, rank: 75, year: 2023 },
  WLD: { hdi: 0.745, ihdi: null, gii: null, rank: null, year: 2023 },
  source: 'UNDP Human Development Report 2025',
  sourceUrl: 'https://hdr.undp.org/data-center/human-development-index',
};

// Policy event annotations for chart timelines
export const ANNOTATIONS = {
  1991: 'Liberalisation',
  2005: 'NRHM launch',
  2008: 'Global financial crisis',
  2014: 'Modi government',
  2015: 'Paris Agreement',
  2016: 'Demonetisation',
  2017: 'GST rollout',
  2020: 'COVID-19',
  2023: 'GDP rebase',
};
