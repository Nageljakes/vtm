import { CATEGORIES, TRAILS, LANDMARKS } from './data/landmarks.js';

const UI = {
  af: {
    pageTitle: 'Voortrekkermonument — Interaktiewe Terreinkaart (1–87)',
    sidebarTitle: 'Terreinkaart 1–87',
    sidebarSubtitle: 'Voortrekkermonument • Pretoria',
    searchPlaceholder: 'Soek #nommer of naam (bv. 62, Fort, Shawu)...',
    allCats: 'Alles (87)',
    noTrail: 'Kies wandelroete (geen)',
    visitedBtn: (n) => `Besoek (${n}/87)`,
    visibleCount: (n) => (n === 1 ? '1 punt sigbaar' : `${n} punte sigbaar`),
    backToSite: '← Ontdek Jou Erfenis',
    modeOfficial: 'Amptelike Kaart',
    modeVector: 'Vektorkaart',
    modeSignboard: "Terreinbordfoto's",
    openList: '☰ Lys (87)',
    embedBtn: '</> Insluit',
    downloadPoster: '↓ Volledige Kaart',
    prev: '← Vorige',
    next: 'Volgende →',
    markVisited: '✓ Merk Besoek',
    markedVisited: '★ Besoek Voltooi',
    embedTitle: 'Sluit Interaktiewe Kaart op Jou Webwerf in',
    embedIntro: 'Plak hierdie responsiewe <iframe>-kode op vtm.org.za of enige WordPress-bladsy om die GitHub Pages-gehoste terreinkaart (1–87) in te sluit:',
    copyCode: 'Kopieer HTML-kode',
    copiedCode: '✓ Gekopieer!',
    signboards: [
      {
        src: 'assets/images/signboard/signboard-top-af.jpg',
        caption: 'Oorspronklike terreinbord — Bo-aansig met volledige Afrikaanse legende (#1–87) en geïllustreerde kaart.',
      },
      {
        src: 'assets/images/signboard/signboard-bottom-en.jpg',
        caption: 'Oorspronklike terreinbord — Onder-aansig met volledige Engelse legende (#1–87) en suidelike reservaatgrens.',
      },
      {
        src: 'assets/images/signboard/signboard-map-closeup.jpg',
        caption: 'Nabyskoot van die Voortrekkermonument, Walaer, Trekroetetuin, Markplein, Fort Schanskop en Pionierswerf.',
      },
      {
        src: 'assets/images/signboard/signboard-full-portrait.jpg',
        caption: 'Volledige portretfoto van die amptelike beskermde terreingidsbord buite by Ontvangs.',
      },
    ],
  },
  en: {
    pageTitle: 'Voortrekker Monument — Interactive Site Map (1–87)',
    sidebarTitle: 'Site Map 1–87',
    sidebarSubtitle: 'Voortrekker Monument • Pretoria',
    searchPlaceholder: 'Search #number or landmark (e.g. 62, Fort, Shawu)...',
    allCats: 'All (87)',
    noTrail: 'Walking trail (none)',
    visitedBtn: (n) => `Visited (${n}/87)`,
    visibleCount: (n) => (n === 1 ? '1 landmark shown' : `${n} landmarks shown`),
    backToSite: '← Discover Your Heritage',
    modeOfficial: 'Official Illustrated',
    modeVector: 'Vector Schematic',
    modeSignboard: 'Signboard Photos',
    openList: '☰ Directory (87)',
    embedBtn: '</> Embed',
    downloadPoster: '↓ Full Poster',
    prev: '← Prev',
    next: 'Next →',
    markVisited: '✓ Mark Visited',
    markedVisited: '★ Visited',
    embedTitle: 'Embed Interactive Map on Your Website',
    embedIntro: 'Paste this responsive <iframe> snippet into vtm.org.za or any WordPress page to host the interactive 1–87 map directly from GitHub Pages:',
    copyCode: 'Copy HTML Snippet',
    copiedCode: '✓ Copied!',
    signboards: [
      {
        src: 'assets/images/signboard/signboard-top-af.jpg',
        caption: 'Original on-site signboard — Upper view showing full Afrikaans directory (#1–87) and illustrated layout.',
      },
      {
        src: 'assets/images/signboard/signboard-bottom-en.jpg',
        caption: 'Original on-site signboard — Lower view showing full English directory (#1–87) and southern reserve.',
      },
      {
        src: 'assets/images/signboard/signboard-map-closeup.jpg',
        caption: 'High-detail closeup of the Monument, Wagon Laager, Trek-Route Garden, Market Square, and Fort Schanskop.',
      },
      {
        src: 'assets/images/signboard/signboard-full-portrait.jpg',
        caption: 'Full portrait reference photograph of the physical signboard installed on Monument grounds.',
      },
    ],
  },
};

const ERA_EN = {
  Terreintoegang: 'Grounds Entrance',
  'Daagliks 08:00–17:30': 'Daily 08:00–17:30',
  'Geopen 10 Junie 2023': 'Opened 10 June 2023',
  'Opvoedkundig & Lewende Geskiedenis': 'Educational & Living History',
  'Klub gestig 1949 • VTM 2022': 'Club est. 1949 • VTM 2022',
  'Buitelewe & Jeug': 'Outdoors & Youth',
  'Tradisionele Volkssport': 'Traditional Folk Sport',
  'Ingewy 1949': 'Inaugurated 1949',
  'Noordelike Verhoogkompleks': 'Northern Stage Complex',
  Feesparkering: 'Festival Parking',
  Gemeenskapsfasiliteit: 'Community Facility',
  'Die Voortrekkers-simbool': 'Die Voortrekkers Emblem',
  Gesinsontspanning: 'Family Recreation',
  'Sport & Leefstyl': 'Sport & Lifestyle',
  '24-Uur Bystand': '24-Hour Assistance',
  'Vroeë 19de Eeu': 'Early 19th Century',
  'Lewende Geskiedenis': 'Living History',
  '16 Desember 1938': '16 December 1938',
  'Taktiese Verdediging 1836–1838': 'Tactical Defence 1836–1838',
  Onthaalgerief: 'Hospitality Facility',
  'Afrikaanse Musiekerfenis': 'Afrikaans Music Heritage',
  Kultuuronthaal: 'Cultural Venue',
  'FAK gestig 1929': 'FAK founded 1929',
  '19de-Eeuse Vervoer': '19th-Century Transport',
  'Piekniek & Kuier': 'Picnic & Gathering',
  'Speel-en-Leer Buite-uitstalling': 'Interactive Outdoor Exhibit',
  '1796–1875 • Replika': '1796–1875 • Replica',
  '1843 • Drakensberg-replika': '1843 • Drakensberg Replica',
  '16 Oktober 1836 • Replika': '16 October 1836 • Replica',
  '16 Desember 1838 • Replika': '16 December 1838 • Replica',
  'Zoeloe-koninkryk 1838 • Konteks': 'Zulu Kingdom 1838 • Context',
  '1835–1838 • Maputo-replika': '1835–1838 • Maputo Replica',
  'Krugerwildtuin “Groot Sewe”': 'Kruger “Magnificent Seven”',
  'Restaurant & Erfenis-tema': 'Heritage Restaurant',
  'Gebou 1897 • ZAR': 'Built 1897 • ZAR',
  'Geopen 30 Jan 2001 • 357 sitplekke': 'Opened 30 Jan 2001 • 357 seats',
  '20ste-Eeuse Krygsgeskiedenis': '20th-Century Military History',
  'ZAR Artillerie 1899': 'ZAR Artillery 1899',
  '1872–1900 • Beeld': '1872–1900 • Statue',
  '1902–1908 • Oos-Afrika-trek': '1902–1908 • East Africa Trek',
  'Onthaal- & Konferensiesaal': 'Banquet & Conference Hall',
  'Heuweltop-onthaal': 'Hilltop Event Venue',
  'Geopen 2024 (120 jaar ná Kruger)': 'Opened 2024 (120 yrs after Kruger)',
  'Anton van Wouw-tradisie': 'Anton van Wouw Tradition',
  'Konferensie- & Uitstalkamer': 'Conference & Exhibition Room',
  'Kultuurtuiste-vennoot': 'Cultural Home Partner',
  'Inheemse Perderas-hulde': 'Indigenous Horse Tribute',
  'Simbool van Mobiliteit': 'Symbol of Mobility',
  'Fees- & Kuierplein': 'Festival & Market Square',
  Gesinsgerief: 'Family Amenity',
  'Hedendaagse Erfeniskuns': 'Contemporary Heritage Art',
  'Kulinêre & Vroue-erfenis': 'Culinary & Women’s Heritage',
  'Kafee & Deli': 'Café & Deli',
  Erfeniswinkel: 'Heritage Shop',
  'Gestig 1931 • Hoofkantoor': 'Founded 1931 • Headquarters',
  'Gelofte 9–16 Des 1838': 'The Vow 9–16 Dec 1838',
  '1938–1949 • 64 Granietwaens': '1938–1949 • 64 Granite Wagons',
  '6-Ton Graniet • Frikkie Kruger & Kirchhoff': '6-Ton Granite • Frikkie Kruger & Kirchhoff',
  '1937–1949 • Gerard Moerdijk': '1937–1949 • Gerard Moerdijk',
  'Onderste Vlak • Geopen 2022': 'Lower Level • Opened 2022',
  'Klip & Grasdak': 'Stone & Thatch',
  'Afrikaanse Digkuns': 'Afrikaans Poetry',
  'Natuurreservaat 1992': 'Nature Reserve 1992',
  Beeldhouwerk: 'Sculpture',
  Erfenisstigting: 'Heritage Foundation',
  '1902–Vandag (120 Jaar in 12 Tonele)': '1902–Today (120 Years in 12 Scenes)',
  '15 000+ Bronne': '15,000+ Sources',
  'Dokumente-, Foto- & Filmargief': 'Documents, Photo & Film Archive',
  'Kultuurvennote & Boekwinkel': 'Cultural Partners & Bookshop',
  'SWA / Grensgebied': 'SWA / Border Area',
  '2009 • Gedenksirkel': '2009 • Memorial Circle',
  'Onthul 25 Oktober 2009': 'Unveiled 25 October 2009',
  Infanteriekorps: 'Infantry Corps',
  'Ingewy 2012 (1978 & 1979 Tragedies)': 'Inaugurated 2012 (1978 & 1979 Tragedies)',
  'Natuurreservaat-wandelroete': 'Nature Reserve Hiking Trail',
  'Onthul 2024 • Ommuurde Gedenktuin': 'Unveiled 2024 • Walled Memorial Garden',
  'Troostuin-middelpunt': 'Garden of Solace Centrepiece',
  'Herdenkings-ossewa': 'Commemorative Ox-Wagon',
  'Eeufeeslaan • Groenkloof 0027': 'Eeufees Road • Groenkloof 0027',
};

function formatEra(era) {
  if (lang === 'en') return ERA_EN[era] || era;
  return era;
}

const params = new URLSearchParams(window.location.search);
let lang = params.get('lang') === 'en' ? 'en' : 'af';
let activeCat = 'all';
let searchQuery = '';
let activeTrail = 'none';
let filterVisited = false;
let mapMode = 'official'; // 'official' | 'vector' | 'signboard'
const initialPin = Number(params.get('pin'));
let selectedId = initialPin >= 1 && initialPin <= 87 ? initialPin : 62;

let visitedSet = new Set();
try {
  const saved = localStorage.getItem('vtm_visited_pins');
  if (saved) visitedSet = new Set(JSON.parse(saved));
} catch {
  // Ignore storage restrictions inside cross-origin iframes
}

// Pan & Zoom state
let scale = 1;
let translateX = 0;
let translateY = 0;
const MIN_SCALE = 0.8;
const MAX_SCALE = 4.6;

// DOM Refs
const mapSidebar = document.getElementById('mapSidebar');
const mapViewport = document.getElementById('mapViewport');
const officialSvg = document.getElementById('officialSvg');
const vectorSvg = document.getElementById('vectorSvg');
const signboardView = document.getElementById('signboardView');
const signboardGrid = document.getElementById('signboardGrid');
const zoomStack = document.getElementById('zoomStack');

const officialViewportGroup = document.getElementById('officialViewportGroup');
const officialTrailLayer = document.getElementById('officialTrailLayer');
const officialPulseLayer = document.getElementById('officialPulseLayer');
const officialPinsLayer = document.getElementById('officialPinsLayer');

const vectorViewportGroup = document.getElementById('vectorViewportGroup');
const vectorTrailLayer = document.getElementById('vectorTrailLayer');
const vectorPulseLayer = document.getElementById('vectorPulseLayer');
const vectorPinsLayer = document.getElementById('vectorPinsLayer');

const searchInput = document.getElementById('mapSearchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const trailSelect = document.getElementById('trailSelect');
const filterVisitedBtn = document.getElementById('filterVisitedBtn');
const categoryBar = document.getElementById('categoryBar');
const directoryList = document.getElementById('directoryList');

const detailCard = document.getElementById('detailCard');
const detailImg = document.getElementById('detailImg');
const detailBadgeId = document.getElementById('detailBadgeId');
const detailBadgeCat = document.getElementById('detailBadgeCat');
const detailBadgeEra = document.getElementById('detailBadgeEra');
const detailTitle = document.getElementById('detailTitle');
const detailDesc = document.getElementById('detailDesc');
const detailHighlights = document.getElementById('detailHighlights');
const toggleVisitedBtn = document.getElementById('toggleVisitedBtn');
const trailBanner = document.getElementById('trailBanner');

const mapLightboxDialog = document.getElementById('mapLightboxDialog');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const embedDialog = document.getElementById('embedDialog');

function activeSvgEl() {
  return mapMode === 'vector' ? vectorSvg : officialSvg;
}

function getFilteredLandmarks() {
  const q = searchQuery.trim().toLowerCase().replace(/^#/, '');
  return LANDMARKS.filter((item) => {
    if (filterVisited && !visitedSet.has(item.id)) return false;
    if (activeCat !== 'all' && item.cat !== activeCat) return false;
    if (!q) return true;
    return (
      String(item.id) === q ||
      String(item.id).includes(q) ||
      item.af.toLowerCase().includes(q) ||
      item.en.toLowerCase().includes(q) ||
      item.zoneAf.toLowerCase().includes(q) ||
      item.zoneEn.toLowerCase().includes(q)
    );
  });
}

function applyTransform(smooth = false) {
  const t = `translate(${translateX} ${translateY}) scale(${scale})`;
  [officialViewportGroup, vectorViewportGroup].forEach((grp) => {
    grp.style.transition = smooth ? 'transform 0.32s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
    grp.setAttribute('transform', t);
  });
}

function clientToSvgPoint(clientX, clientY) {
  const svg = activeSvgEl();
  const pt = svg.createSVGPoint();
  pt.x = clientX;
  pt.y = clientY;
  const ctm = svg.getScreenCTM();
  return ctm ? pt.matrixTransform(ctm.inverse()) : { x: 500, y: 376 };
}

function zoomAtPoint(factor, cx, cy, smooth = true) {
  const prevScale = scale;
  const nextScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale * factor));
  const ratio = nextScale / prevScale;
  translateX = cx - (cx - translateX) * ratio;
  translateY = cy - (cy - translateY) * ratio;
  scale = nextScale;
  applyTransform(smooth);
}

function focusOnLandmark(item) {
  if (!item) return;
  const targetScale = Math.max(scale, 1.9);
  const center = mapMode === 'vector' ? { x: 500, y: 500 } : { x: 500, y: 376 };
  const px = mapMode === 'vector' ? item.vecX : item.x;
  const py = mapMode === 'vector' ? item.vecY : item.y;
  scale = targetScale;
  translateX = center.x - px * scale;
  translateY = center.y - py * scale;
  applyTransform(true);
}

function resetView() {
  scale = 1;
  translateX = 0;
  translateY = 0;
  applyTransform(true);
}

function renderCategories() {
  const t = UI[lang];
  let html = `<button type="button" class="cat-pill" data-cat="all" aria-pressed="${activeCat === 'all'}">${t.allCats}</button>`;
  for (const [key, meta] of Object.entries(CATEGORIES)) {
    const label = lang === 'af' ? meta.af : meta.en;
    html += `<button type="button" class="cat-pill" data-cat="${key}" aria-pressed="${activeCat === key}"><span class="cat-dot" style="background:${meta.color};"></span>${label}</button>`;
  }
  categoryBar.innerHTML = html;
}

function renderTrailDropdown() {
  const t = UI[lang];
  const prev = activeTrail;
  let html = `<option value="none">${t.noTrail}</option>`;
  for (const [key, tr] of Object.entries(TRAILS)) {
    const label = lang === 'af' ? tr.af : tr.en;
    html += `<option value="${key}" ${prev === key ? 'selected' : ''}>${label}</option>`;
  }
  trailSelect.innerHTML = html;
}

function renderDirectory() {
  const list = getFilteredLandmarks();
  const t = UI[lang];
  document.getElementById('footerCountLabel').textContent = t.visibleCount(list.length);
  filterVisitedBtn.textContent = t.visitedBtn(visitedSet.size);
  filterVisitedBtn.setAttribute('aria-pressed', String(filterVisited));

  directoryList.innerHTML = list
    .map((item) => {
      const catColor = CATEGORIES[item.cat].color;
      const title = lang === 'af' ? item.af : item.en;
      const zone = lang === 'af' ? item.zoneAf : item.zoneEn;
      const visited = visitedSet.has(item.id);
      return `
        <button type="button" class="dir-item" data-id="${item.id}" aria-current="${item.id === selectedId}" role="listitem">
          <span class="dir-badge" style="background:${catColor};">${item.id}</span>
          <span class="dir-meta">
            <span class="dir-title">${title}</span>
            <span class="dir-sub">${zone} • ${formatEra(item.era)}</span>
          </span>
          ${visited ? `<span class="dir-check" aria-label="${lang === 'af' ? 'Besoek' : 'Visited'}">✓</span>` : ''}
        </button>`;
    })
    .join('');
}

function renderPinsForLayer(pinsLayer, pulseLayer, trailLayer, useVector) {
  const filteredIds = new Set(getFilteredLandmarks().map((i) => i.id));
  const trailStops = activeTrail !== 'none' && TRAILS[activeTrail] ? TRAILS[activeTrail].stops : null;
  const trailSet = trailStops ? new Set(trailStops) : null;
  const ns = 'http://www.w3.org/2000/svg';

  pinsLayer.innerHTML = '';
  pulseLayer.innerHTML = '';
  trailLayer.innerHTML = '';

  // Trail polyline
  if (trailStops && trailStops.length >= 2) {
    const coords = trailStops
      .map((id) => LANDMARKS.find((l) => l.id === id))
      .filter(Boolean)
      .map((item) => `${useVector ? item.vecX : item.x},${useVector ? item.vecY : item.y}`)
      .join(' ');

    const glow = document.createElementNS(ns, 'polyline');
    glow.setAttribute('points', coords);
    glow.setAttribute('fill', 'none');
    glow.setAttribute('stroke', '#171c16');
    glow.setAttribute('stroke-width', useVector ? '7' : '5.5');
    glow.setAttribute('stroke-linecap', 'round');
    glow.setAttribute('stroke-linejoin', 'round');
    glow.setAttribute('opacity', '0.72');

    const line = document.createElementNS(ns, 'polyline');
    line.setAttribute('points', coords);
    line.setAttribute('fill', 'none');
    line.setAttribute('stroke', '#e2ae48');
    line.setAttribute('stroke-width', useVector ? '3.5' : '2.8');
    line.setAttribute('stroke-dasharray', '9 7');
    line.setAttribute('stroke-linecap', 'round');
    line.setAttribute('stroke-linejoin', 'round');
    line.setAttribute('class', 'trail-line');

    trailLayer.appendChild(glow);
    trailLayer.appendChild(line);
  }

  for (const item of LANDMARKS) {
    const px = useVector ? item.vecX : item.x;
    const py = useVector ? item.vecY : item.y;
    const isSelected = item.id === selectedId;
    const isDimmed = !filteredIds.has(item.id) || (trailSet && !trailSet.has(item.id) && !isSelected);
    const isVisited = visitedSet.has(item.id);
    const catColor = CATEGORIES[item.cat].color;

    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', `map-pin ${isSelected ? 'is-active' : ''} ${isDimmed ? 'is-dimmed' : ''}`);
    g.setAttribute('data-id', String(item.id));
    g.setAttribute('role', 'button');
    g.setAttribute('tabindex', '0');
    g.setAttribute('aria-label', `#${item.id} ${lang === 'af' ? item.af : item.en}`);

    const rBase = useVector ? (isSelected ? 11.2 : 8.8) : (isSelected ? 9.2 : 7.4);
    const circle = document.createElementNS(ns, 'circle');
    circle.setAttribute('cx', String(px));
    circle.setAttribute('cy', String(py));
    circle.setAttribute('r', String(rBase));
    circle.setAttribute('fill', isSelected ? '#e2ae48' : catColor);
    circle.setAttribute('stroke', isVisited ? '#fde047' : '#ffffff');
    circle.setAttribute('stroke-width', isSelected ? '2.2' : '1.4');
    circle.setAttribute('filter', useVector ? 'url(#pinShadowVec)' : 'url(#pinShadowOfficial)');

    const text = document.createElementNS(ns, 'text');
    text.setAttribute('x', String(px));
    text.setAttribute('y', String(py + (useVector ? 3 : 2.5)));
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('fill', isSelected ? '#171c16' : '#ffffff');
    text.setAttribute('font-size', useVector ? (isSelected ? '9' : '7.8') : (isSelected ? '7.5' : '6.4'));
    text.setAttribute('font-weight', '800');
    text.setAttribute('pointer-events', 'none');
    text.textContent = String(item.id);

    g.appendChild(circle);
    g.appendChild(text);

    g.addEventListener('click', (e) => {
      e.stopPropagation();
      selectLandmark(item.id, true);
    });
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectLandmark(item.id, true);
      }
    });

    pinsLayer.appendChild(g);

    if (isSelected) {
      const pulse = document.createElementNS(ns, 'circle');
      pulse.setAttribute('cx', String(px));
      pulse.setAttribute('cy', String(py));
      pulse.setAttribute('r', String(rBase + 2));
      pulse.setAttribute('fill', 'none');
      pulse.setAttribute('stroke', '#e2ae48');
      pulse.setAttribute('stroke-width', '2.5');
      pulse.setAttribute('class', 'pin-pulse');
      pulseLayer.appendChild(pulse);
    }
  }
}

function renderAllMapLayers() {
  renderPinsForLayer(officialPinsLayer, officialPulseLayer, officialTrailLayer, false);
  renderPinsForLayer(vectorPinsLayer, vectorPulseLayer, vectorTrailLayer, true);
  renderTrailBanner();
}

function renderTrailBanner() {
  if (activeTrail === 'none' || !TRAILS[activeTrail]) {
    trailBanner.hidden = true;
    return;
  }
  const tr = TRAILS[activeTrail];
  trailBanner.hidden = false;
  trailBanner.innerHTML = `
    <strong style="color:var(--amber-400);display:block;margin-bottom:0.2rem;">${lang === 'af' ? tr.af : tr.en}</strong>
    <span style="display:block;color:var(--travertine-200);margin-bottom:0.35rem;">${lang === 'af' ? tr.descAf : tr.descEn}</span>
    <span style="color:var(--ink-on-dark-muted);font-size:0.74rem;">${lang === 'af' ? tr.durationAf : tr.durationEn}</span>
  `;
}

function renderSignboards() {
  const list = UI[lang].signboards;
  signboardGrid.innerHTML = list
    .map(
      (s, i) => `
      <figure class="signboard-card">
        <img src="${s.src}" alt="${s.caption}" width="1024" height="768" loading="lazy" data-lightbox-idx="${i}">
        <figcaption>${s.caption}</figcaption>
      </figure>`
    )
    .join('');
}

function updateDetailCard() {
  const item = LANDMARKS.find((l) => l.id === selectedId);
  if (!item) {
    detailCard.hidden = true;
    return;
  }
  const t = UI[lang];
  const title = lang === 'af' ? item.af : item.en;
  const catLabel = lang === 'af' ? CATEGORIES[item.cat].af : CATEGORIES[item.cat].en;
  const desc = lang === 'af' ? item.descAf : item.descEn;
  const highlights = lang === 'af' ? item.highlightsAf : item.highlightsEn;

  detailImg.src = item.img;
  detailImg.alt = title;
  detailBadgeId.textContent = `#${item.id}`;
  detailBadgeCat.textContent = catLabel;
  detailBadgeCat.style.background = CATEGORIES[item.cat].color;
  detailBadgeCat.style.color = '#fff';
  detailBadgeEra.textContent = formatEra(item.era);
  detailTitle.textContent = title;
  detailDesc.textContent = desc;
  detailHighlights.innerHTML = highlights.map((h) => `<li>${h}</li>`).join('');

  document.getElementById('prevPinBtn').textContent = t.prev;
  document.getElementById('nextPinBtn').textContent = t.next;

  const isVisited = visitedSet.has(item.id);
  toggleVisitedBtn.textContent = isVisited ? t.markedVisited : t.markVisited;
  detailCard.hidden = false;
}

function selectLandmark(id, shouldPan = false) {
  selectedId = id;
  if (mapMode === 'signboard') {
    setMapMode('official');
  }
  updateDetailCard();
  renderDirectory();
  renderAllMapLayers();
  if (shouldPan) {
    const item = LANDMARKS.find((l) => l.id === id);
    focusOnLandmark(item);
  }
  // Scroll active directory row gently into view inside sidebar
  const activeRow = directoryList.querySelector(`.dir-item[data-id="${id}"]`);
  activeRow?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function setMapMode(nextMode) {
  mapMode = nextMode;
  document.getElementById('modeOfficialBtn').setAttribute('aria-pressed', String(nextMode === 'official'));
  document.getElementById('modeVectorBtn').setAttribute('aria-pressed', String(nextMode === 'vector'));
  document.getElementById('modeSignboardBtn').setAttribute('aria-pressed', String(nextMode === 'signboard'));

  officialSvg.hidden = nextMode !== 'official';
  vectorSvg.hidden = nextMode !== 'vector';
  signboardView.hidden = nextMode !== 'signboard';
  zoomStack.hidden = nextMode === 'signboard';
  if (nextMode === 'signboard') {
    detailCard.hidden = true;
    renderSignboards();
  } else {
    updateDetailCard();
  }
  resetView();
}

function applyLanguage(nextLang) {
  lang = nextLang;
  document.documentElement.lang = lang;
  const t = UI[lang];
  document.title = t.pageTitle;
  document.getElementById('sidebarTitle').textContent = t.sidebarTitle;
  document.getElementById('sidebarSubtitle').textContent = t.sidebarSubtitle;
  searchInput.placeholder = t.searchPlaceholder;
  document.getElementById('backToSiteLink').textContent = t.backToSite;
  document.getElementById('modeOfficialBtn').textContent = t.modeOfficial;
  document.getElementById('modeVectorBtn').textContent = t.modeVector;
  document.getElementById('modeSignboardBtn').textContent = t.modeSignboard;
  document.getElementById('openDrawerBtn').textContent = t.openList;
  document.getElementById('openEmbedBtn').textContent = t.embedBtn;
  document.getElementById('downloadPosterLink').textContent = t.downloadPoster;
  document.getElementById('mapLangToggle').textContent = lang === 'af' ? 'AF ✓ | EN' : 'AF | EN ✓';

  document.getElementById('embedDialogTitle').textContent = t.embedTitle;
  document.getElementById('embedIntro').textContent = t.embedIntro;
  document.getElementById('copyEmbedBtn').textContent = t.copyCode;

  renderCategories();
  renderTrailDropdown();
  renderDirectory();
  renderAllMapLayers();
  updateDetailCard();
  if (mapMode === 'signboard') renderSignboards();
}

function openLightbox(src, title, caption) {
  lightboxTitle.textContent = title;
  lightboxImg.src = src;
  lightboxImg.alt = title;
  lightboxCaption.textContent = caption;
  mapLightboxDialog.showModal();
}

// Light-dismiss fallback for Safari/browsers lacking closedby="any"
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const outside = (e, dlg) => {
    const r = dlg.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  for (const dlg of document.querySelectorAll('dialog[closedby="any"]')) {
    let downOut = false;
    dlg.addEventListener('pointerdown', (e) => {
      downOut = outside(e, dlg);
    });
    dlg.addEventListener('pointerup', (e) => {
      if (downOut && outside(e, dlg)) dlg.close();
    });
  }
}

// Drag & Pinch/Wheel Pan/Zoom Listeners
let dragging = false;
let dragStart = { x: 0, y: 0 };
let startTrans = { x: 0, y: 0 };

mapViewport.addEventListener('mousedown', (e) => {
  if (mapMode === 'signboard') return;
  dragging = true;
  dragStart = clientToSvgPoint(e.clientX, e.clientY);
  startTrans = { x: translateX, y: translateY };
});

window.addEventListener('mousemove', (e) => {
  if (!dragging) return;
  const cur = clientToSvgPoint(e.clientX, e.clientY);
  translateX = startTrans.x + (cur.x - dragStart.x);
  translateY = startTrans.y + (cur.y - dragStart.y);
  applyTransform(false);
});

window.addEventListener('mouseup', () => {
  dragging = false;
});

mapViewport.addEventListener(
  'wheel',
  (e) => {
    if (mapMode === 'signboard') return;
    e.preventDefault();
    const pt = clientToSvgPoint(e.clientX, e.clientY);
    zoomAtPoint(e.deltaY < 0 ? 1.16 : 0.86, pt.x, pt.y, false);
  },
  { passive: false }
);

let touchDist = null;
let touchStartPt = null;
let touchStartT = null;

mapViewport.addEventListener(
  'touchstart',
  (e) => {
    if (mapMode === 'signboard') return;
    if (e.touches.length === 1) {
      touchStartPt = clientToSvgPoint(e.touches[0].clientX, e.touches[0].clientY);
      touchStartT = { x: translateX, y: translateY };
    } else if (e.touches.length === 2) {
      touchStartPt = null;
      touchDist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
    }
  },
  { passive: true }
);

mapViewport.addEventListener(
  'touchmove',
  (e) => {
    if (mapMode === 'signboard') return;
    e.preventDefault();
    if (e.touches.length === 1 && touchStartPt) {
      const cur = clientToSvgPoint(e.touches[0].clientX, e.touches[0].clientY);
      translateX = touchStartT.x + (cur.x - touchStartPt.x);
      translateY = touchStartT.y + (cur.y - touchStartPt.y);
      applyTransform(false);
    } else if (e.touches.length === 2 && touchDist) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const mid = clientToSvgPoint(
        (e.touches[0].clientX + e.touches[1].clientX) / 2,
        (e.touches[0].clientY + e.touches[1].clientY) / 2
      );
      zoomAtPoint(dist / touchDist, mid.x, mid.y, false);
      touchDist = dist;
    }
  },
  { passive: false }
);

mapViewport.addEventListener('touchend', () => {
  touchDist = null;
  touchStartPt = null;
});

// UI Event Listeners
document.getElementById('modeOfficialBtn').addEventListener('click', () => setMapMode('official'));
document.getElementById('modeVectorBtn').addEventListener('click', () => setMapMode('vector'));
document.getElementById('modeSignboardBtn').addEventListener('click', () => setMapMode('signboard'));

document.getElementById('zoomInBtn').addEventListener('click', () => {
  const c = mapMode === 'vector' ? 500 : 376;
  zoomAtPoint(1.28, 500, c, true);
});
document.getElementById('zoomOutBtn').addEventListener('click', () => {
  const c = mapMode === 'vector' ? 500 : 376;
  zoomAtPoint(0.78, 500, c, true);
});
document.getElementById('resetViewBtn').addEventListener('click', resetView);

document.getElementById('mapLangToggle').addEventListener('click', () => {
  applyLanguage(lang === 'af' ? 'en' : 'af');
});

document.getElementById('openEmbedBtn').addEventListener('click', () => {
  embedDialog.showModal();
});

document.getElementById('copyEmbedBtn').addEventListener('click', async () => {
  const code = document.getElementById('embedCodeBlock').innerText;
  try {
    await navigator.clipboard.writeText(code);
    document.getElementById('copyEmbedBtn').textContent = UI[lang].copiedCode;
    setTimeout(() => {
      document.getElementById('copyEmbedBtn').textContent = UI[lang].copyCode;
    }, 2000);
  } catch {
    // Fallback ignored if clipboard blocked
  }
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  clearSearchBtn.hidden = !searchQuery;
  renderDirectory();
  renderAllMapLayers();
});

clearSearchBtn.addEventListener('click', () => {
  searchQuery = '';
  searchInput.value = '';
  clearSearchBtn.hidden = true;
  renderDirectory();
  renderAllMapLayers();
});

trailSelect.addEventListener('change', (e) => {
  activeTrail = e.target.value;
  renderAllMapLayers();
  if (activeTrail !== 'none' && TRAILS[activeTrail]?.stops.length) {
    resetView();
    selectLandmark(TRAILS[activeTrail].stops[0], true);
  }
});

filterVisitedBtn.addEventListener('click', () => {
  filterVisited = !filterVisited;
  renderDirectory();
  renderAllMapLayers();
});

categoryBar.addEventListener('click', (e) => {
  const btn = e.target.closest('.cat-pill');
  if (!btn) return;
  activeCat = btn.dataset.cat;
  renderCategories();
  renderDirectory();
  renderAllMapLayers();
});

directoryList.addEventListener('click', (e) => {
  const btn = e.target.closest('.dir-item');
  if (!btn) return;
  const id = Number(btn.dataset.id);
  selectLandmark(id, true);
  mapSidebar.classList.remove('is-open');
});

document.getElementById('openDrawerBtn').addEventListener('click', () => {
  mapSidebar.classList.add('is-open');
});
document.getElementById('closeDrawerBtn').addEventListener('click', () => {
  mapSidebar.classList.remove('is-open');
});

document.getElementById('closeDetailBtn').addEventListener('click', () => {
  detailCard.hidden = true;
  selectedId = null;
  renderDirectory();
  renderAllMapLayers();
});

document.getElementById('prevPinBtn').addEventListener('click', () => {
  const next = selectedId && selectedId > 1 ? selectedId - 1 : 87;
  selectLandmark(next, true);
});
document.getElementById('nextPinBtn').addEventListener('click', () => {
  const next = selectedId && selectedId < 87 ? selectedId + 1 : 1;
  selectLandmark(next, true);
});

toggleVisitedBtn.addEventListener('click', () => {
  if (!selectedId) return;
  if (visitedSet.has(selectedId)) visitedSet.delete(selectedId);
  else visitedSet.add(selectedId);
  try {
    localStorage.setItem('vtm_visited_pins', JSON.stringify([...visitedSet]));
  } catch {
    // Ignore storage error
  }
  updateDetailCard();
  renderDirectory();
  renderAllMapLayers();
});

detailImg.addEventListener('click', () => {
  const item = LANDMARKS.find((l) => l.id === selectedId);
  if (!item) return;
  openLightbox(
    item.img,
    `#${item.id} ${lang === 'af' ? item.af : item.en}`,
    lang === 'af' ? item.descAf : item.descEn
  );
});

signboardGrid.addEventListener('click', (e) => {
  const img = e.target.closest('img[data-lightbox-idx]');
  if (!img) return;
  const sb = UI[lang].signboards[Number(img.dataset.lightboxIdx)];
  if (sb) openLightbox(sb.src, UI[lang].modeSignboard, sb.caption);
});

// Listen for postMessage deep-links from index.html parent page
window.addEventListener('message', (e) => {
  const data = e.data;
  if (!data || typeof data !== 'object') return;
  if (data.type === 'VTM_SELECT_PIN' && Number(data.id) >= 1 && Number(data.id) <= 87) {
    selectLandmark(Number(data.id), true);
  }
  if (data.type === 'VTM_SET_LANG' && (data.lang === 'af' || data.lang === 'en')) {
    applyLanguage(data.lang);
  }
});

// Init
applyLanguage(lang);
if (initialPin >= 1 && initialPin <= 87) {
  selectLandmark(initialPin, true);
}
