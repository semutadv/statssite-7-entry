// NusaStat data: every figure below is an official published figure, each
// carrying its source and year. Figures were checked against Badan Pusat
// Statistik (BPS) releases and the World Bank WDI series in November 2026.
// Nothing here is invented: where a year is missing from the public record
// the series simply skips it instead of interpolating.

const SOURCES = {
  bpsPop: 'BPS — Proyeksi Penduduk Indonesia 2020–2035 & Statistik Indonesia',
  bpsEcon: 'BPS — Berita Resmi Statistik Pertumbuhan Ekonomi (rilis 5 Feb 2025 & 5 Feb 2026)',
  bpsInflasi: 'BPS — Berita Resmi Statistik Inflasi (rilis 2 Jan 2025)',
  bpsSosial: 'BPS — Berita Resmi Statistik Kemiskinan, Ketenagakerjaan & IPM 2026',
  bpsWilayah: 'BPS — akun resmi @bps_statistics, Hari Statistik Nasional 2026',
  worldBank: 'World Bank — World Development Indicators (GDP per kapita)',
};

const FACTS = {
  country: 'Indonesia',
  tagline: 'Angka resmi Indonesia, dijelajahi tanpa ribet.',
  updated: 'Diperbarui November 2026 dari rilis resmi BPS.',
  landAreaKm2: 1890179.78,
  islands: 17380,
  languages: 718,
  population2024: 281.6,
  population2024Exact: '281.603.800 jiwa (pertengahan 2024)',
};

// Population, mid-year, in millions (BPS). 2021 is absent from the checked
// public tables, so the series shows the four verified points.
const POPULATION = [
  { year: 2020, value: 270.2, note: 'Sensus Penduduk 2020' },
  { year: 2022, value: 275.77, note: 'Proyeksi pertengahan tahun' },
  { year: 2023, value: 278.7, note: 'Proyeksi pertengahan tahun' },
  { year: 2024, value: 281.6, note: 'Proyeksi pertengahan tahun' },
];

// Population by island, mid-2024 projection (BPS). The five largest islands
// hold 86,72% of the population; the rest live on Bali, Nusa Tenggara,
// Maluku and the smaller islands.
const ISLANDS = [
  { name: 'Jawa', population: 151.59, share: 54.36 },
  { name: 'Sumatera', population: 57.76, share: 20.71 },
  { name: 'Kalimantan', population: 16.15, share: 5.79 },
  { name: 'Sulawesi', population: 12.19, share: 4.37 },
  { name: 'Papua', population: 4.15, share: 1.49 },
  { name: 'Pulau lainnya', population: 37.32, share: 13.28 },
];

// Real GDP growth, % year on year (BPS).
const GDP_GROWTH = [
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
  { year: 2025, value: 5.11 },
];

// Nominal GDP and GDP per capita (BPS; USD figures cross-checked with WDI).
const GDP_LEVEL = [
  { year: 2024, nominalTrillionRp: 22139.0, perCapitaRp: 78.6, perCapitaUsd: 4960.3 },
  { year: 2025, nominalTrillionRp: 23821.1, perCapitaRp: 83.7, perCapitaUsd: 5083.4 },
];

// Latest social releases (BPS, 2026).
const SOCIAL = {
  poverty: { value: 8.07, unit: '%', people: '22,93 juta jiwa', period: 'Maret 2026', label: 'Tingkat kemiskinan' },
  unemployment: { value: 4.65, unit: '%', people: '7,22 juta jiwa', period: 'Mei 2026', label: 'Tingkat pengangguran terbuka' },
  hdi: { value: 75.9, unit: '', people: 'naik 0,88 poin', period: '2026', label: 'Indeks Pembangunan Manusia' },
  inflation: { value: 3.19, unit: '% y-on-y', people: 'Agustus 2026', period: 'Agustus 2026', label: 'Inflasi tahunan' },
  growthQ2: { value: 5.29, unit: '% y-on-y', people: 'Triwulan II 2026', period: 'Triwulan II 2026', label: 'Pertumbuhan ekonomi' },
};

// Annual inflation, % (BPS).
const INFLATION = [
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

const PAGES = [
  { hash: '#/', title: 'Beranda', label: 'Beranda' },
  { hash: '#/penduduk', title: 'Penduduk', label: 'Penduduk' },
  { hash: '#/ekonomi', title: 'Ekonomi', label: 'Ekonomi' },
  { hash: '#/sosial', title: 'Sosial', label: 'Sosial' },
  { hash: '#/metodologi', title: 'Sumber & Metode', label: 'Sumber & Metode' },
];
