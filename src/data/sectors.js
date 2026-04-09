export const COUNTRIES = [
  { code: 'IND', label: 'India' },
  { code: 'CHN', label: 'China' },
  { code: 'WLD', label: 'World' },
];

export const MACRO_INDICATORS = [
  { label: 'GDP', ind: 'NY.GDP.MKTP.KD.ZG', u: '%', dec: 1 },
  { label: 'Mfg/GDP', ind: 'NV.IND.MANF.ZS', u: '%', dec: 1 },
  { label: 'CPI', ind: 'FP.CPI.TOTL.ZG', u: '%', dec: 1 },
  { label: 'FLFPR', ind: 'SL.TLF.CACT.FE.ZS', u: '%', dec: 1 },
  { label: 'U5', ind: 'SH.DYN.MORT', u: '', dec: 1 },
  { label: 'CO₂', ind: 'EN.ATM.CO2E.PC', u: 't', dec: 2 },
];

export const SECTORS = [
  {
    id: 'economy', name: 'Economy & Governance', color: '#2058A8', cssVar: 'var(--a)',
    stats: [
      { eye: 'GDP Growth', ind: 'NY.GDP.MKTP.KD.ZG', u: '%', dec: 1, border: 'var(--a)', desc: 'Annual real GDP growth' },
      { eye: 'Manufacturing / GDP', ind: 'NV.IND.MANF.ZS', u: '%', dec: 2, border: 'var(--r)', desc: 'Manufacturing value added' },
      { eye: 'Top 1% Income', ind: null, hardcode: 22.6, u: '%', dec: 1, border: 'var(--am)', desc: 'Pre-tax national income, 2022-23', src: 'World Inequality Lab 2024', srcUrl: 'https://wid.world/wp-content/uploads/2024/03/WorldInequalityLab_WP2024_09_Income-and-Wealth-Inequality-in-India-1922-2023_Final.pdf', year: '2023' },
      { eye: 'Agri Employment', ind: 'SL.AGR.EMPL.ZS', u: '%', dec: 1, border: 'var(--t)', desc: '% of total employment (ILO)' },
    ],
    charts: [
      { title: 'GDP Composition', sub: 'Agriculture · Industry · Services — % of GDP', inds: ['NV.SRV.TOTL.ZS', 'NV.IND.TOTL.ZS', 'NV.AGR.TOTL.ZS'], labels: ['Services', 'Industry', 'Agriculture'], colors: ['#6B3FA0', '#2058A8', '#1B7A65'], annotations: { 1991: 'Liberalisation', 2016: 'Demonetisation', 2020: 'COVID-19' } },
      { title: 'Inequality Timeline', sub: 'Top 10% vs Bottom 50% income share', hardcode: true },
    ],
    story: { title: 'The Velvet Rope Economy', desc: "India's GDP grows at 6.5–7.6%. Its manufacturing share just hit a 64-year low.", href: '/stories/economy-velvet-rope-v2.html' },
  },
  {
    id: 'health', name: 'Public Health & Nutrition', color: '#C8203A', cssVar: 'var(--r)',
    stats: [
      { eye: 'Under-5 Mortality', ind: 'SH.DYN.MORT', u: '', dec: 1, border: 'var(--r)', desc: 'Per 1,000 live births' },
      { eye: 'Maternal Mortality', ind: 'SH.STA.MMRT', u: '', dec: 0, border: 'var(--r)', desc: 'Per 100,000 live births' },
      { eye: 'Stunting', ind: 'SH.STA.STNT.ZS', u: '%', dec: 1, border: 'var(--am)', desc: 'Children under 5', n: 8 },
      { eye: 'Health Spending', ind: 'SH.XPD.CHEX.GD.ZS', u: '%', dec: 1, border: 'var(--t)', desc: '% of GDP' },
    ],
    charts: [
      { title: 'Under-5 Mortality Trend', sub: 'Per 1,000 live births', inds: ['SH.DYN.MORT'], labels: ['U5 mortality'], colors: ['#C8203A'], unit: '', annotations: { 2005: 'NRHM launch', 2020: 'COVID-19' } },
      { title: 'Health Expenditure', sub: '% of GDP', inds: ['SH.XPD.CHEX.GD.ZS'], labels: ['Health exp'], colors: ['#C8203A'] },
    ],
  },
  {
    id: 'gender', name: 'Gender & Social Norms', color: '#6B3FA0', cssVar: 'var(--v)',
    stats: [
      { eye: 'Female LFPR', ind: 'SL.TLF.CACT.FE.ZS', u: '%', dec: 1, border: 'var(--v)', desc: 'ILO modelled, 15+' },
      { eye: 'Male LFPR', ind: 'SL.TLF.CACT.MA.ZS', u: '%', dec: 1, border: 'var(--a)', desc: 'ILO modelled, 15+' },
      { eye: 'Female Labour Income', ind: null, hardcode: 15.7, u: '%', dec: 1, border: 'var(--r)', desc: "Women's share — unchanged in a decade", src: 'World Inequality Report 2026', srcUrl: 'https://wid.world', year: '2024' },
      { eye: 'Life Expectancy', ind: 'SP.DYN.LE00.IN', u: ' yr', dec: 1, border: 'var(--v)', desc: 'At birth, years' },
    ],
    charts: [
      { title: 'Female vs Male LFPR', sub: 'The persistent participation gap', inds: ['SL.TLF.CACT.MA.ZS', 'SL.TLF.CACT.FE.ZS'], labels: ['Male', 'Female'], colors: ['#2058A8', '#6B3FA0'] },
      { title: 'Life Expectancy', sub: 'At birth, years', inds: ['SP.DYN.LE00.IN'], labels: ['Life expectancy'], colors: ['#6B3FA0'], unit: ' yr' },
    ],
  },
  {
    id: 'agri', name: 'Agriculture & Food Systems', color: '#1B7A65', cssVar: 'var(--t)',
    stats: [
      { eye: 'Agriculture / GDP', ind: 'NV.AGR.TOTL.ZS', u: '%', dec: 1, border: 'var(--t)', desc: 'Value added, % of GDP' },
      { eye: 'Agri Employment', ind: 'SL.AGR.EMPL.ZS', u: '%', dec: 1, border: 'var(--t)', desc: '% of total (ILO)' },
      { eye: 'Trade / GDP', ind: 'NE.TRD.GNFS.ZS', u: '%', dec: 1, border: 'var(--a)', desc: 'Total trade, % of GDP' },
      { eye: 'GDP Per Capita', ind: 'NY.GDP.PCAP.PP.CD', u: '$', dec: 0, border: 'var(--am)', desc: 'PPP, current intl $' },
    ],
    charts: [
      { title: 'Agriculture % of GDP', sub: 'Declining — 43% of workers, 18% of output', inds: ['NV.AGR.TOTL.ZS'], labels: ['Agri % GDP'], colors: ['#1B7A65'] },
      { title: 'Employment in Agriculture', sub: '% of total (ILO)', inds: ['SL.AGR.EMPL.ZS'], labels: ['Agri employment'], colors: ['#1B7A65'] },
    ],
  },
  {
    id: 'edu', name: 'Education & Skilling', color: '#D4823E', cssVar: 'var(--am)',
    stats: [
      { eye: 'Secondary GER', ind: 'SE.SEC.ENRR', u: '%', dec: 1, border: 'var(--am)', desc: 'Gross enrollment ratio' },
      { eye: 'Tertiary GER', ind: 'SE.TER.ENRR', u: '%', dec: 1, border: 'var(--a)', desc: 'Gross enrollment ratio' },
      { eye: 'Education Spending', ind: 'SE.XPD.TOTL.GD.ZS', u: '%', dec: 1, border: 'var(--t)', desc: 'Govt expenditure, % GDP' },
      { eye: 'Youth Unemployment', ind: 'SL.UEM.1524.ZS', u: '%', dec: 1, border: 'var(--r)', desc: 'Ages 15-24, ILO est.' },
    ],
    charts: [
      { title: 'Enrollment Trends', sub: 'Secondary & tertiary GER', inds: ['SE.SEC.ENRR', 'SE.TER.ENRR'], labels: ['Secondary', 'Tertiary'], colors: ['#D4823E', '#2058A8'] },
      { title: 'Youth Unemployment', sub: 'Ages 15-24', inds: ['SL.UEM.1524.ZS'], labels: ['Youth UR'], colors: ['#C8203A'], annotations: { 2020: 'COVID-19' } },
    ],
  },
  {
    id: 'climate', name: 'Climate & Environment', color: '#0F8B6E', cssVar: 'var(--m)',
    stats: [
      { eye: 'CO₂ Per Capita', ind: 'EN.ATM.CO2E.PC', u: ' t', dec: 2, border: 'var(--m)', desc: 'Metric tons' },
      { eye: 'Renewable Energy', ind: 'EG.FEC.RNEW.ZS', u: '%', dec: 1, border: 'var(--m)', desc: '% of final consumption' },
      { eye: 'Forest Area', ind: 'AG.LND.FRST.ZS', u: '%', dec: 1, border: 'var(--t)', desc: '% of land area' },
      { eye: 'Electricity Access', ind: 'EG.ELC.ACCS.ZS', u: '%', dec: 1, border: 'var(--am)', desc: '% of population' },
    ],
    charts: [
      { title: 'CO₂ Emissions', sub: 'Metric tons per capita', inds: ['EN.ATM.CO2E.PC'], labels: ['CO₂/cap'], colors: ['#0F8B6E'], unit: 't', annotations: { 2015: 'Paris Agreement' } },
      { title: 'Renewable Energy', sub: '% of final energy consumption', inds: ['EG.FEC.RNEW.ZS'], labels: ['Renewable %'], colors: ['#0F8B6E'] },
    ],
  },
];

// UNDP HDI indicator IDs
export const HDI_INDICATORS = {
  hdi: 137506,
  ihdi: 138806,
  gii: 68606,
  gdi: 137906,
  mpi: 38406,
};
