// NusaStat views: hash router and one renderer per page. Every page is
// built from data.js at load time; nothing is fetched.

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

function sourceNote(key) {
  const p = el('p', 'source', 'Sumber: ' + SOURCES[key]);
  return p;
}

function kpiCard(big, unit, label, sub) {
  const card = el('article', 'kpi');
  card.append(el('div', 'kpi-big', big), el('div', 'kpi-unit', unit), el('div', 'kpi-label', label), el('div', 'kpi-sub', sub));
  return card;
}

function tableFrom(headers, rows, caption) {
  const wrap = el('div', 'table-wrap');
  const table = document.createElement('table');
  table.className = 'data-table';
  if (caption) {
    const cap = document.createElement('caption');
    cap.textContent = caption;
    table.appendChild(cap);
  }
  const thead = document.createElement('thead');
  const hr = document.createElement('tr');
  for (const h of headers) hr.appendChild(el('th', '', h));
  thead.appendChild(hr);
  const tbody = document.createElement('tbody');
  for (const row of rows) {
    const tr = document.createElement('tr');
    for (const cell of row) tr.appendChild(el('td', '', String(cell)));
    tbody.appendChild(tr);
  }
  table.append(thead, tbody);
  wrap.appendChild(table);
  return wrap;
}

function sectionTitle(title, intro) {
  const head = el('div', 'page-head');
  head.append(el('h1', '', title));
  if (intro) head.append(el('p', 'lede', intro));
  return head;
}

function renderHome() {
  const root = el('div', 'page');
  root.appendChild(sectionTitle('Indonesia dalam angka', 'Ringkasan resmi terbaru: penduduk, ekonomi, dan kesejahteraan — masing-masing dengan sumber dan tahunnya.'));
  const kpis = el('div', 'kpi-grid');
  kpis.append(
    kpiCard('281,6', 'juta jiwa', 'Penduduk 2024', 'BPS, pertengahan 2024'),
    kpiCard('5,11', '%', 'Pertumbuhan ekonomi 2025', 'BPS, rilis 5 Feb 2026'),
    kpiCard('Rp83,7', 'juta', 'PDB per kapita 2025', '≈ US$5.083 — BPS'),
    kpiCard('8,07', '%', 'Tingkat kemiskinan', 'Maret 2026 — BPS'),
  );
  root.appendChild(kpis);

  const grid = el('div', 'two-col');
  const c1 = el('section', 'card');
  c1.append(el('h2', '', 'Penduduk 2020–2024'), el('p', 'card-sub', 'Juta jiwa, pertengahan tahun (BPS)'));
  c1.appendChild(lineChart(POPULATION.map((p) => ({ x: String(p.year), y: p.value })), { label: 'Jumlah penduduk Indonesia 2020 sampai 2024' }));
  c1.appendChild(sourceNote('bpsPop'));
  const c2 = el('section', 'card');
  c2.append(el('h2', '', 'Pertumbuhan ekonomi'), el('p', 'card-sub', 'PDB riil, % year-on-year (BPS)'));
  c2.appendChild(barChart(GDP_GROWTH.map((g) => ({ x: String(g.year), y: g.value })), { decimals: 2, label: 'Pertumbuhan ekonomi Indonesia 2020 sampai 2025' }));
  c2.appendChild(sourceNote('bpsEcon'));
  grid.append(c1, c2);
  root.appendChild(grid);

  const glance = el('section', 'card');
  glance.append(el('h2', '', 'Sekilas Indonesia'));
  const facts = el('div', 'fact-grid');
  const fact = (v, l) => {
    const d = el('div', 'fact');
    d.append(el('div', 'fact-v', v), el('div', 'fact-l', l));
    return d;
  };
  facts.append(
    fact('1.890.180 km²', 'Luas wilayah daratan'),
    fact('17.380', 'Pulau'),
    fact('718', 'Bahasa daerah'),
    fact('38', 'Provinsi'),
    fact('54,36%', 'Penduduk tinggal di Jawa'),
    fact('75,90', 'Indeks Pembangunan Manusia 2026'),
  );
  glance.append(facts, sourceNote('bpsWilayah'));
  root.appendChild(glance);

  const latest = el('section', 'card');
  latest.append(el('h2', '', 'Rilis terbaru 2026'), el('p', 'card-sub', 'Angka-angka paling segar dari BPS.'));
  const list = el('ul', 'latest-list');
  const items = [
    `Ekonomi tumbuh ${SOCIAL.growthQ2.value}% pada ${SOCIAL.growthQ2.period} (y-on-y).`,
    `Inflasi tahunan ${SOCIAL.inflation.value}% pada ${SOCIAL.inflation.period}.`,
    `Kemiskinan ${SOCIAL.poverty.value}% — ${SOCIAL.poverty.people} — pada ${SOCIAL.poverty.period}.`,
    `Pengangguran terbuka ${SOCIAL.unemployment.value}% — ${SOCIAL.unemployment.people} — pada ${SOCIAL.unemployment.period}.`,
    `IPM mencapai ${SOCIAL.hdi.value}, ${SOCIAL.hdi.people.toLowerCase()}.`,
  ];
  for (const t of items) list.appendChild(el('li', '', t));
  latest.append(list, sourceNote('bpsSosial'));
  root.appendChild(latest);
  return root;
}

function renderPenduduk() {
  const root = el('div', 'page');
  root.appendChild(sectionTitle('Penduduk', 'Indonesia adalah negara berpenduduk terbesar keempat di dunia. Pertumbuhannya melambat perlahan — sekitar 1% per tahun — sementara persebarannya masih sangat timpang.'));
  const kpis = el('div', 'kpi-grid');
  kpis.append(
    kpiCard('281,6', 'juta jiwa', 'Penduduk 2024', FACTS.population2024Exact),
    kpiCard('270,2', 'juta jiwa', 'Penduduk 2020', 'Sensus Penduduk 2020'),
    kpiCard('+1,0', '% / tahun', 'Laju tumbuh 2023–2024', 'BPS'),
    kpiCard('54,36', '%', 'Tinggal di Jawa', '151,59 juta jiwa'),
  );
  root.appendChild(kpis);

  const chart = el('section', 'card');
  chart.append(el('h2', '', 'Jumlah penduduk, 2020–2024'), el('p', 'card-sub', 'Juta jiwa. Tahun 2021 tidak tampil: tabel publik BPS yang dicek tidak memuat angka pertengahan tahun itu.'));
  chart.appendChild(lineChart(POPULATION.map((p) => ({ x: String(p.year), y: p.value })), { label: 'Jumlah penduduk Indonesia' }));
  chart.appendChild(sourceNote('bpsPop'));
  root.appendChild(chart);

  const dist = el('section', 'card');
  dist.append(el('h2', '', 'Di mana penduduk tinggal'), el('p', 'card-sub', 'Proyeksi pertengahan 2024 (BPS). Jawa menampung lebih dari separuh penduduk di kurang dari 7% luas daratan.'));
  const donutWrap = el('div', 'donut-row');
  donutWrap.appendChild(donut(54.36, 'Penduduk Jawa', 'di Jawa'));
  const donutText = el('p', 'donut-note', 'Jawa: 151,59 juta jiwa dari 281,6 juta. Lima pulau terbesar menampung 86,72% penduduk; sisanya 13,28% tersebar di Bali, Nusa Tenggara, Maluku, dan pulau-pulau kecil.');
  donutWrap.appendChild(donutText);
  dist.appendChild(donutWrap);
  dist.appendChild(shareBars(ISLANDS.map((i) => ({ name: i.name, value: i.population, display: `${fmtNum(i.population, 2)} jt · ${fmtNum(i.share, 2)}%` }))));
  dist.appendChild(sourceNote('bpsPop'));
  root.appendChild(dist);

  root.appendChild(tableFrom(
    ['Tahun', 'Penduduk (juta jiwa)', 'Keterangan'],
    POPULATION.map((p) => [p.year, fmtNum(p.value, 2), p.note]),
    'Tabel penduduk 2020–2024',
  ));
  root.appendChild(sourceNote('bpsPop'));
  return root;
}

function renderEkonomi() {
  const root = el('div', 'page');
  root.appendChild(sectionTitle('Ekonomi', 'Perekonomian Indonesia tumbuh di kisaran 5% sejak pulih dari kontraksi pandemi 2020. PDB per kapita menembus US$5.000 pada 2025.'));
  const kpis = el('div', 'kpi-grid');
  kpis.append(
    kpiCard('Rp23.821', 'triliun', 'PDB harga berlaku 2025', 'BPS'),
    kpiCard('5,11', '%', 'Pertumbuhan 2025', 'naik dari 5,03% (2024)'),
    kpiCard('US$5.083', '', 'PDB per kapita 2025', 'Rp83,7 juta — BPS'),
    kpiCard('1,57', '%', 'Inflasi 2024', 'terendah sejak 2020'),
  );
  root.appendChild(kpis);

  const growth = el('section', 'card');
  growth.append(el('h2', '', 'Pertumbuhan ekonomi, 2020–2025'), el('p', 'card-sub', 'PDB riil, % year-on-year. Kontraksi 2020 adalah dampak pandemi COVID-19.'));
  growth.appendChild(barChart(GDP_GROWTH.map((g) => ({ x: String(g.year), y: g.value })), { decimals: 2, label: 'Pertumbuhan ekonomi 2020 sampai 2025' }));
  growth.appendChild(sourceNote('bpsEcon'));
  root.appendChild(growth);

  const grid = el('div', 'two-col');
  const infl = el('section', 'card');
  infl.append(el('h2', '', 'Inflasi tahunan'), el('p', 'card-sub', '%, rata-rata tahun kalender (BPS). Lonjakan 2022 mengikuti penyesuaian harga BBM.'));
  infl.appendChild(lineChart(INFLATION.map((i) => ({ x: String(i.year), y: i.value })), { decimals: 2, label: 'Inflasi tahunan 2020 sampai 2024' }));
  infl.appendChild(sourceNote('bpsInflasi'));
  const level = el('section', 'card');
  level.append(el('h2', '', 'Besarnya ekonomi'), el('p', 'card-sub', 'PDB atas dasar harga berlaku (BPS; USD dari World Bank WDI).'));
  level.appendChild(tableFrom(
    ['Tahun', 'PDB (Rp triliun)', 'Per kapita (Rp juta)', 'Per kapita (US$)'],
    GDP_LEVEL.map((g) => [g.year, fmtNum(g.nominalTrillionRp, 1), fmtNum(g.perCapitaRp, 1), fmtNum(g.perCapitaUsd, 1)]),
    'PDB dan PDB per kapita',
  ));
  level.appendChild(sourceNote('bpsEcon'));
  grid.append(infl, level);
  root.appendChild(grid);
  return root;
}

function renderSosial() {
  const root = el('div', 'page');
  root.appendChild(sectionTitle('Sosial', 'Kemiskinan turun di bawah 9% dan pengangguran di bawah 5% pada 2026, sementara kualitas hidup — diukur IPM — terus membaik.'));
  const kpis = el('div', 'kpi-grid');
  kpis.append(
    kpiCard(fmtNum(SOCIAL.poverty.value, 2), '%', SOCIAL.poverty.label, `${SOCIAL.poverty.period} · ${SOCIAL.poverty.people}`),
    kpiCard(fmtNum(SOCIAL.unemployment.value, 2), '%', SOCIAL.unemployment.label, `${SOCIAL.unemployment.period} · ${SOCIAL.unemployment.people}`),
    kpiCard(fmtNum(SOCIAL.hdi.value, 2), '', SOCIAL.hdi.label, `${SOCIAL.hdi.period} · ${SOCIAL.hdi.people}`),
    kpiCard(fmtNum(SOCIAL.inflation.value, 2), '%', SOCIAL.inflation.label, SOCIAL.inflation.period),
  );
  root.appendChild(kpis);

  const card = el('section', 'card');
  card.append(el('h2', '', 'Membaca angka sosial'), el('p', 'card-sub', 'Apa arti angka-angka ini untuk kehidupan sehari-hari.'));
  const list = el('ul', 'read-list');
  const points = [
    ['Kemiskinan 8,07%', '— sekitar 1 dari 12 penduduk hidup di bawah garis kemiskinan pada Maret 2026. Garis kemiskinan dihitung BPS dari kebutuhan minimum makanan dan non-makanan.'],
    ['Pengangguran 4,65%', '— 7,22 juta orang angkatan kerja belum bekerja pada Mei 2026. Angka ini turun seiring pulihnya lapangan kerja pasca-pandemi.'],
    ['IPM 75,90', '— menggabungkan harapan hidup, lama sekolah, dan pengeluaran per kapita. Kenaikan 0,88 poin pada 2026 didorong perbaikan pendidikan, kesehatan, dan daya beli.'],
    ['Inflasi 3,19%', '— harga-harga naik 3,19% dibanding Agustus 2025, dipicu antara lain daging ayam dan emas perhiasan.'],
  ];
  for (const [b, rest] of points) {
    const li = el('li', '');
    const strong = el('strong', '', b);
    li.append(strong, document.createTextNode(rest));
    list.appendChild(li);
  }
  card.append(list, sourceNote('bpsSosial'));
  root.appendChild(card);

  const note = el('section', 'card');
  note.append(el('h2', '', 'Catatan'), el('p', '', 'Angka kemiskinan dan pengangguran diukur dua kali setahun oleh BPS melalui Susenas dan Sakernas. Seri historis lengkapnya tersedia di tabel statistik BPS — halaman ini menampilkan rilis terbarunya agar angka yang Anda lihat selalu yang paling segar.'));
  root.appendChild(note);
  return root;
}

function renderMetodologi() {
  const root = el('div', 'page');
  root.appendChild(sectionTitle('Sumber & metode', 'Setiap angka di situs ini berasal dari publikasi resmi. Tidak ada angka yang dibuat-buat, dan tidak ada yang diinterpolasi.'));
  const card = el('section', 'card');
  card.append(el('h2', '', 'Daftar sumber'));
  const list = el('ul', 'source-list');
  const entries = [
    ['Penduduk & sebaran pulau', SOURCES.bpsPop],
    ['Pertumbuhan ekonomi & PDB', SOURCES.bpsEcon],
    ['Inflasi', SOURCES.bpsInflasi],
    ['Kemiskinan, pengangguran & IPM', SOURCES.bpsSosial],
    ['Luas wilayah, pulau & bahasa', SOURCES.bpsWilayah],
    ['PDB per kapita (US$)', SOURCES.worldBank],
  ];
  for (const [label, src] of entries) {
    const li = el('li', '');
    li.append(el('strong', '', label + ': '), document.createTextNode(src));
    list.appendChild(li);
  }
  card.appendChild(list);
  root.appendChild(card);

  const how = el('section', 'card');
  how.append(el('h2', '', 'Bagaimana situs ini dibuat'));
  const steps = el('ol', 'how-list');
  for (const s of [
    'Angka diambil dari rilis resmi BPS dan seri World Bank WDI, lalu dicek silang dengan pemberitaan rilisnya pada November 2026.',
    'Angka disajikan apa adanya, lengkap dengan tahun dan sumber di bawah setiap grafik dan tabel.',
    'Seri yang bolong (misalnya penduduk 2021) dibiarkan bolong — tidak diisi dengan perkiraan.',
    'Situs ini statis dan bekerja luring: semua angka tersimpan di berkasnya sendiri, tanpa permintaan jaringan.',
  ]) steps.appendChild(el('li', '', s));
  how.appendChild(steps);
  root.appendChild(how);

  const about = el('section', 'card');
  about.append(el('h2', '', 'Tentang NusaStat'), el('p', '', 'NusaStat adalah situs peraga statistik — bukan situs resmi pemerintah. Untuk data resmi dan seri lengkapnya, kunjungi Badan Pusat Statistik di bps.go.id dan World Bank di data.worldbank.org. Nama, desain, dan teks situs ini asli dan tidak meniru merek situs mana pun.'));
  root.appendChild(about);
  return root;
}

const ROUTES = {
  '#/': renderHome,
  '#/penduduk': renderPenduduk,
  '#/ekonomi': renderEkonomi,
  '#/sosial': renderSosial,
  '#/metodologi': renderMetodologi,
};

function currentRoute() {
  const hash = window.location.hash || '#/';
  return ROUTES[hash] ? hash : '#/';
}

function render() {
  const main = document.getElementById('main');
  main.replaceChildren();
  const route = currentRoute();
  main.appendChild(ROUTES[route]());
  for (const link of document.querySelectorAll('.nav-link')) {
    link.classList.toggle('active', link.getAttribute('href') === route);
    if (link.getAttribute('href') === route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  const title = PAGES.find((p) => p.hash === route)?.title || 'Beranda';
  document.title = `NusaStat — ${title} · Statistik Indonesia`;
  window.scrollTo(0, 0);
}
