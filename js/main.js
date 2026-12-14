import {
  ARCHITECTURAL_ELEMENTS,
  CENOTAPH_TREASURES,
  TIMELINE_EVENTS,
} from './data/monument-elements.js';
import { FRIEZE_PANELS } from './data/frieze-panels.js';
import { LANDMARKS } from './data/landmarks.js';

const I18N = {
  af: {
    pageTitle: 'Ontdek Jou Erfenis — Voortrekkermonument (Amptelike Erfenisgids & Interaktiewe Kaart)',
    brandSub: 'Ontdek Jou Erfenis',
    navArch: 'Argitektuur',
    navHeldesaal: 'Heldesaal (27)',
    navSenotaaf: 'Senotaaf & Sonstraal',
    navVrijheidsreis: 'Vrijheidsreis',
    navMap: 'Terreinkaart (1–87)',
    navTerrain: 'Trekroetetuin',
    buyTicketShort: 'Koop Kaartjie',
    buyTicketFull: 'Koop vandag jou kaartjie',
    openMapFull: 'Open Volskerm-kaart ↗',
    heroEyebrow: 'Kultuurtuiste van die Afrikaner • Pretoria • Gestig 1949',
    heroTitle: 'Ontdek Jou Erfenis',
    heroLead:
      'In 1835 het duisende mense die destydse Kaapkolonie met al hul besittings verlaat op soek na vryheid om ’n eie toekoms te skep—’n toekoms waarin hulle vry kon wees om te lewe volgens hul siening van hul lewe en toekoms.',
    heroCopy1:
      'Die Voortrekkermonument is die simboliese inkleding en uitleg van hul reis wat geweef is met idealisme, moed, deursettingsvermoë, vindingrykheid en hoop … vir vryheid. Derduisende plaaslike en internasionale toeriste besoek jaarliks Monumentkoppie om hierdie verhaal—van die Groot Trek tot die Anglo-Boereoorlog en vandag—interaktief te verken.',
    heroCopy2:
      'Verken hier elke argitektoniese detail, al 27 marmerfriespanele, die astronomiese 16 Desember-sonstraal, W.H. Coetzer se tapisserieë, én al 87 punte op ons GitHub-gehoste interaktiewe terreinkaart.',
    heroExploreBtn: 'Verken Monument-elemente ↓',
    heroMapBtn: 'Open Interaktiewe Kaart (1–87)',
    heroCaption: 'Gerard Moerdijk se 62 m granietaltaar • Nasionale Erfenisterrein (2011)',
    statHeight: 'Monumenthoogte (40×40 m basis)',
    statFrieze: 'Marmerfriespanele (Langste ter wêreld)',
    statWagons: 'Graniet-ossewaens in die Walaer',
    statSun: 'Astronomiese Sonstraal op Senotaaf',
    statTerrain: 'Terreinbakens & Natuurreservaat',
    archKicker: 'Argitektuur & Simboliek • Gerard Moerdijk & Anton van Wouw',
    archTitle: 'Elke Element van die Voortrekkermonument',
    archSubtitle:
      'Klik op enige van die 12 gemerkte punte op die deursnit-diagram hieronder—van die Assegaaihek en 64-wa Walaer tot die Buffelkop, Belgiese geelglas, Dubbelkoepel en die onderste Vrijheidsreis-museum—om sy presiese geskiedenis, afmetings en simboliek te ontdek.',
    zoomPhoto: '⤢ Vergroot Foto',
    locateOnMap: 'Wys op Terreinkaart →',
    prevBtn: '← Vorige',
    nextBtn: 'Volgende →',
    heldeKicker: 'Binne die Monument • Hoofvlak',
    heldeTitle: 'Die Heldesaal & 27 Marmerfriespanele',
    heldeSubtitle:
      'Die Heldesaal is die eerste vertrek wat besoekers betree wanneer hulle deur die Monument se voordeur stap. Teen die vier wande loop die verhaal van die Groot Trek (1835–1852) kloksgewys oor 27 Italiaanse Querceta-marmerpanele (92 meter lank)—die langste aaneenlopende historiese marmerfries ter wêreld—oor ’n marmervloer met wyer wordende konsentriese ringe onder twee koepels.',
    friezeCraftNote:
      'Beeldhouers (Harmony Hall, Pretoria 1942–1946): Peter Kirchhoff, Hennie Potgieter, Laurika Postma & Frikkie Kruger. Uitgekap in Querceta-marmer deur 50 meesters by Romanelli Studio, Florence (1947–1950).',
    friezeSearchPlaceholder: 'Soek paneel (bv. Bloedrivier, Retief, 13)...',
    senKicker: 'Sentrale Fokuspunt • Onder die Heldesaal',
    senTitle: 'Die Senotaafsaal, Sonstraal & Erfeniskatte',
    senSubtitle:
      'Soos wat jy by die trappe aan weerskante van die Heldesaal afgaan, staan jy in die Senotaafsaal rondom die rooi graniet-senotaaf—omring deur die 1938 Ewige Vlam, W.H. Coetzer se 15 tapisserieë en “Trek oor die Drakensberg”, die Gelofte-loodglaspaneel, Grietjie die kanon, die Johanna van der Merwe- en Laas-ossewaens, en die FAK-VTM Kunsgalery.',
    simTitle: '16 Desember 12:00 Sonstraal-simulator',
    simDesc:
      'Elke jaar op 16 Desember om 12:00 (Geloftedag) skyn ’n enkele sonstraal deur die boonste koepel en vloer-oculus—die 33ste straal by die 32 vloerstrale—om die woorde “Ons vir jou, Suid-Afrika” op die rooi graniet-senotaaf te verlig. Skuif die tydskaal hieronder om die belyning te sien.',
    snapNoon: 'Spring na 16 Des 12:00',
    viewRealBeam: 'Sien Egte Sonstraalfoto',
    fakGalleryTitle: 'FAK-VTM Kunsgalery in die Senotaafsaal',
    fakGalleryText:
      'Skilderye en beeldhouwerke van wêreldbekende kunstenaars word in die Senotaafsaal uitgestal en te koop aangebied. Kontak Marize Möller by',
    viewGalleryPhoto: 'Bekyk Kunsgalery',
    vrijKicker: 'Onderste Vlak van die Monument • #63',
    vrijTitle: 'Vrijheidsreis-museumuitstalling & Moerdijk-saal',
    vrijP1:
      'Vanuit die Senotaafsaal beweeg besoekers na die onderste vloer van die Monument waar die Vrijheidsreis-museumuitstalling jonk en oud op ’n interaktiewe speel-en-leer-reis neem—vanaf die Groot Trek regdeur tot by die republiekwording van Suid-Afrika en die bou van die Voortrekkermonument.',
    vrijP2:
      'Hierdie unieke oudiovisuele skatkamer bevat geskiedkundige artefakte soos Sarel Cilliers se broek, ’n oorspronklike afskrif van die Retief-Dingaan-traktaat, Piet Retief se waterfles en gebedsboeke, kleimakette wat Trektonele voorstel, tapisserie-kunswerke én die Moerdijk-saal oor die ontwerp, bou en 1949-inhuldiging van die Monument.',
    locateVrijheidsreis: 'Wys Vrijheidsreis (#63) op Kaart →',
    viewRelicsBtn: 'Sien Artefakte',
    guideKicker: 'Delf Dieper • Beskikbaar in 8 Tale • R310',
    guideTitle: 'Die Amptelike Voortrekkermonument (VTM)-gids',
    guideText:
      'Wil jy meer weet oor die geskiedenis van die honderde voorwerpe, besienswaardighede, artefakte en uitstallings in en rondom die Monument? Die VTM-gids bevat meer as ’n duisend pragfoto’s, interessante feite en QR-kodes om video’s en klankgrepe te beleef terwyl jy stap—beskikbaar in agt (8) tale by Ontvangs vir slegs R310 of bestel direk by Rebecca Letsoene.',
    guideOrderBtn: 'Bestel by rebeccaletsoene@kultuurtuiste.org.za',
    timelineKicker: 'Chronologie 1835–Vandag',
    timelineTitle: 'Van die Groot Trek tot Nasionale Erfenisterrein',
    mapSecKicker: 'GitHub-Gehoste Interaktiewe Terreinkaart • Alle 87 Punte',
    mapSecTitle: 'Verken die Hele Monumentterrein (1–87)',
    mapSecSubtitle:
      'Wissel tussen die skoongemaakte amptelike geïllustreerde terreinkaart, die skematiese vektorkaart en jou vier oorspronklike terreinbordfoto’s. Soek enige nommer (1–87), filter volgens kategorie, of volg een van ses geanimeerde wandelroetes.',
    mapBarLabel: 'Interaktiewe Kaart-enjin (map.html)',
    embedSnippetBtn: '</> Insluitkode (GitHub)',
    downloadFullPoster: '↓ Laai Terreinkaart Af',
    terrainKicker: 'Res van die Terrein • Buitelug & Museums',
    terrainTitle: 'Die Ontdekkingsreis Buite die Monument',
    terrainSubtitle:
      'Jou erfenisreis is beslis nie verby sodra jou toer deur die Monument self eindig nie. Klik “Wys op Kaart” op enige baken om sy presiese ligging direk op die interaktiewe terreinkaart oop te maak.',
    trekKicker: 'Buitelug Speel-en-Leer Uitstalling • Punte #28–#35',
    trekTitle: 'Die Historiese Trekroetetuin',
    trekP1:
      'Die Historiese Trekroetetuin beeld die verhaal van die Groot Trek op kleinskaal uit met riviere, bergpasse en replikas van monumente regoor Suid-Afrika—vergesel van borde met liriese gedigte oor die rol van die ossewaens, die Bybel, die kinders en die Gelofte.',
    trekP2:
      'Trek jou vellies aan en stap in die spore van vyf Voortrekkerleiers (Louis Tregardt, Hendrik Potgieter, Gerrit Maritz, Piet Retief en Piet Uys), vind jou weg kaalvoet oor die Drakensberg saam met Susanna Smit, besoek die Geloftekerk, staan stil waar Dirkie Uys sy gewonde pa by Italeni verdedig het, sien uMgungundlovu en trap in die spore van Shawu by die “plek van die olifante”.',
    footerAddress: 'Eeufeeslaan, Groenkloof, Pretoria, 0027',
    footerLinksTitle: 'Skakels & Kaart',
    visitBloodRiver: 'Besoek Bloedrivier',
    footerCuratorsTitle: 'Kurators & Gids',
    footerFakLabel: 'FAK-VTM Kunsgalery: Marize Möller —',
    footerGuideLabel: 'VTM-gids (R310): Rebecca Letsoene —',
    footerHostNote: 'Gehuisves op GitHub Pages — vry van advertensies & skoon vir insluiting',
    embedModalTitle: 'Sluit Terreinkaart via GitHub Pages in',
    embedModalDesc:
      'Gebruik hierdie <iframe> op WordPress / Avada by vtm.org.za om die selfstandige interaktiewe kaart vanaf GitHub Pages te laai:',
    copyCodeBtn: 'Kopieer Insluitkode',
    copiedBtn: '✓ Gekopieer!',
    readMore: 'Lees volledige geskiedenis ↗',
    svgCutawayHeading: 'VOORTREKKERMONUMENT — DEURSNIT & ELEMENTE (1–12)',
    svgVrijheidsreis: 'VRIJHEIDSREIS-MUSEUM & MOERDIJK-SAAL',
    svgSenotaaf: 'SENOTAAFSAAL',
    svgFriezeBand: '27 MARMERFRIESPANELE (92 M)',
    svgSunAperture: 'SONOPENING (BOONSTE KOEPEL)',
    svgHeldesaalFloor: 'HELDESAAL VLOER',
    walls: [
      { id: 'all', label: 'Alles (27)' },
      { id: 'east', label: 'Oosmuur (1–8)' },
      { id: 'south', label: 'Suidmuur (9–16)' },
      { id: 'west', label: 'Wesmuur (17–24)' },
      { id: 'north', label: 'Noordwes (25–27)' },
    ],
  },
  en: {
    pageTitle: 'Discover Afrikaner Heritage — Voortrekker Monument (Interactive Guide & Map)',
    brandSub: 'Discover Afrikaner Heritage',
    navArch: 'Architecture',
    navHeldesaal: 'Hall of Heroes (27)',
    navSenotaaf: 'Cenotaph & Sunbeam',
    navVrijheidsreis: 'Vrijheidsreis',
    navMap: 'Site Map (1–87)',
    navTerrain: 'Trek Garden',
    buyTicketShort: 'Buy Ticket',
    buyTicketFull: 'Buy your ticket today',
    openMapFull: 'Open Fullscreen Map ↗',
    heroEyebrow: 'Cultural Home of the Afrikaner • Pretoria • Est. 1949',
    heroTitle: 'Discover Afrikaner Heritage',
    heroLead:
      'In 1835, thousands of people left the Cape Colony with all their possessions in search of freedom to create their own future—a future in which they could live freely according to their vision of life.',
    heroCopy1:
      'The Voortrekker Monument is the symbolic embodiment and architectural expression of that journey woven with idealism, courage, perseverance, ingenuity, and hope. Thousands of local and international visitors climb Monument Hill annually to explore this story from the Great Trek to the Anglo-Boer War and beyond.',
    heroCopy2:
      'Explore every architectural element, all 27 marble frieze panels, the astronomical 16 December noon sunbeam, W.H. Coetzer’s tapestries, and all 87 mapped stops on our GitHub-hosted interactive grounds map.',
    heroExploreBtn: 'Explore Monument Elements ↓',
    heroMapBtn: 'Open Interactive Map (1–87)',
    heroCaption: 'Gerard Moerdijk’s 62m granite altar • National Heritage Site (2011)',
    statHeight: 'Monument Height (40×40m base)',
    statFrieze: 'Marble Frieze Panels (World’s longest)',
    statWagons: 'Granite Ox-Wagons in the Laager',
    statSun: 'Astronomical Sunbeam on Cenotaph',
    statTerrain: 'Mapped Landmarks & 341 ha Reserve',
    archKicker: 'Architecture & Symbolism • Gerard Moerdijk & Anton van Wouw',
    archTitle: 'Every Element of the Voortrekker Monument',
    archSubtitle:
      'Click any of the 12 interactive hotspots on the architectural cutaway below—from the Assegai Gate and 64-Wagon Laager to the Cape Buffalo Keystone, Belgian amber windows, Double Dome, and Vrijheidsreis Museum—to uncover its exact history, scale, and symbolism.',
    zoomPhoto: '⤢ Zoom Photo',
    locateOnMap: 'Locate on Site Map →',
    prevBtn: '← Previous',
    nextBtn: 'Next →',
    heldeKicker: 'Inside the Monument • Main Level',
    heldeTitle: 'The Hall of Heroes & 27 Marble Frieze Panels',
    heldeSubtitle:
      'The Hall of Heroes is the first space visitors enter through the Monument’s main bronze doors. Around its four walls runs the story of the Great Trek (1835–1852) clockwise across 27 Italian Querceta marble panels (92 metres)—the longest continuous historical marble frieze in the world—framing a concentric-ring marble floor below two domes.',
    friezeCraftNote:
      'Sculpted at Harmony Hall, Pretoria (1942–1946) by Peter Kirchhoff, Hennie Potgieter, Laurika Postma & Frikkie Kruger; carved in Querceta marble by 50 artisans at Romanelli Studios, Florence (1947–1950).',
    friezeSearchPlaceholder: 'Search frieze panel (e.g. Blood River, Retief, 13)...',
    senKicker: 'Central Focal Point • Beneath the Hall of Heroes',
    senTitle: 'Cenotaph Hall, Solar Beam & Historic Treasures',
    senSubtitle:
      'Descending either staircase from the Hall of Heroes opens into the vast Cenotaph Hall centred around the red granite Cenotaph—surrounded by the 1938 Eternal Flame, W.H. Coetzer’s 15 wool tapestries and “Trek over the Drakensberg”, the Vow stained-glass window, Grietjie the cannon, the Johanna van der Merwe & Laas ox-wagons, and the FAK-VTM Art Gallery.',
    simTitle: '16 December 12:00 Sunbeam Simulator',
    simDesc:
      'Each year on 16 December at precisely 12:00 noon, a solitary shaft of sunlight pierces the upper dome aperture and Hall of Heroes oculus—acting as the 33rd ray alongside 32 floor rays—to illuminate “Ons vir jou, Suid-Afrika” (We for thee, South Africa) on the Cenotaph. Drag the slider below to simulate the solar alignment.',
    snapNoon: 'Snap to 16 Dec 12:00',
    viewRealBeam: 'View Real Sunbeam Photo',
    fakGalleryTitle: 'FAK-VTM Art Gallery in the Cenotaph Hall',
    fakGalleryText:
      'Paintings and sculptures by renowned South African artists are exhibited and available for acquisition inside the Cenotaph Hall. Enquiries: Marize Möller at',
    viewGalleryPhoto: 'View Art Gallery',
    vrijKicker: 'Lower Floor of the Monument • #63',
    vrijTitle: 'Vrijheidsreis Museum Exhibition & Moerdijk Hall',
    vrijP1:
      'Descending below the Cenotaph Hall reveals the Vrijheidsreis Museum, guiding young and old through an interactive play-and-learn exhibition from the Great Trek right through to the Republic of South Africa and the building of the Monument.',
    vrijP2:
      'Highlights include Sarel Cilliers’ preserved trousers, an original copy of the Retief–Dingane Treaty, Piet Retief’s water flask and prayer books, sculpted clay Trek dioramas, tapestries, and the Moerdijk Hall detailing how Gerard Moerdijk designed and built the Monument.',
    locateVrijheidsreis: 'Locate Vrijheidsreis (#63) on Map →',
    viewRelicsBtn: 'View Relics',
    guideKicker: 'Delve Deeper • Available in 8 Languages • R310',
    guideTitle: 'The Official Voortrekker Monument (VTM) Guidebook',
    guideText:
      'Explore hundreds of objects, monuments, and exhibitions inside and around the site with over 1,000 photographs and interactive QR codes linking to video and audio tours. Available in 8 languages at Reception for R310 or via Rebecca Letsoene.',
    guideOrderBtn: 'Order via rebeccaletsoene@kultuurtuiste.org.za',
    timelineKicker: 'Historical Timeline 1835–Today',
    timelineTitle: 'From the Great Trek to National Heritage Site',
    mapSecKicker: 'GitHub-Hosted Interactive Site Map • All 87 Landmarks',
    mapSecTitle: 'Explore the Complete Monument Grounds (1–87)',
    mapSecSubtitle:
      'Switch effortlessly between the cleaned official illustrated map, schematic vector map, and your 4 on-site signboard photographs. Search any #number (1–87), filter by category, or follow 6 animated walking routes.',
    mapBarLabel: 'Interactive Map Engine (map.html)',
    embedSnippetBtn: '</> Embed Code (GitHub)',
    downloadFullPoster: '↓ Download Full Poster',
    terrainKicker: 'Rest of the Terrain • Outdoor & Precinct Museums',
    terrainTitle: 'Your Heritage Journey Beyond the Monument Walls',
    terrainSubtitle:
      'The Monument grounds span dozens of historical memorials, museums, nature trails, and family venues. Click “Locate on Site Map” on any precinct card to focus that landmark on the interactive map above.',
    trekKicker: 'Outdoor Learn-While-You-Explore Exhibit • Stops #28–#35',
    trekTitle: 'The Historical Trek-Route Garden',
    trekP1:
      'The Historical Trek-Route Garden tells the story of the Great Trek in miniature, featuring flowing streams, mountain passes, and scale replicas of monuments across South Africa paired with poetry plaques reflecting on the ox-wagons, the Bible, children, and the Vow.',
    trekP2:
      'Walk in the footsteps of five Voortrekker leaders (Louis Tregardt, Hendrik Potgieter, Gerrit Maritz, Piet Retief, and Piet Uys), cross the Drakensberg barefoot with Susanna Smit, inspect the Church of the Vow, stand where Dirkie Uys defended his father at Italeni, visit uMgungundlovu, and trace Shawu the Kruger tusker.',
    footerAddress: 'Eeufees Rd, Groenkloof, Pretoria, 0027',
    footerLinksTitle: 'Links & Map',
    visitBloodRiver: 'Visit Blood River',
    footerCuratorsTitle: 'Curators & Guide',
    footerFakLabel: 'FAK-VTM Art Gallery: Marize Möller —',
    footerGuideLabel: 'VTM Guide (R310): Rebecca Letsoene —',
    footerHostNote: 'Hosted cleanly on GitHub Pages — ad-free & ready to embed',
    embedModalTitle: 'Embed Site Map via GitHub Pages',
    embedModalDesc:
      'Paste this responsive <iframe> into WordPress / Avada on vtm.org.za to host the standalone 1–87 interactive map directly from GitHub Pages:',
    copyCodeBtn: 'Copy Embed Snippet',
    copiedBtn: '✓ Copied!',
    readMore: 'Read full history ↗',
    svgCutawayHeading: 'VOORTREKKER MONUMENT — CUTAWAY & ELEMENTS (1–12)',
    svgVrijheidsreis: 'VRIJHEIDSREIS MUSEUM & MOERDIJK HALL',
    svgSenotaaf: 'CENOTAPH HALL',
    svgFriezeBand: '27 MARBLE FRIEZE PANELS (92 M)',
    svgSunAperture: 'SOLAR APERTURE (UPPER DOME)',
    svgHeldesaalFloor: 'HALL OF HEROES FLOOR',
    walls: [
      { id: 'all', label: 'All (27)' },
      { id: 'east', label: 'East Wall (1–8)' },
      { id: 'south', label: 'South Wall (9–16)' },
      { id: 'west', label: 'West Wall (17–24)' },
      { id: 'north', label: 'North-West (25–27)' },
    ],
  },
};

const TERRAIN_SHOWCASE_IDS = [81, 78, 67, 20, 37, 46, 19, 68, 84, 64];

let lang = 'af';
let selectedArchId = ARCHITECTURAL_ELEMENTS[0].id;
let selectedWall = 'all';
let friezeSearch = '';
let selectedFriezeNum = 1;
let mapFrameReady = false;
let pendingMapPin = null;

// DOM Elements
const cutawayHotspots = document.getElementById('cutawayHotspots');
const cutawayPills = document.getElementById('cutawayPills');
const friezeWallTabs = document.getElementById('friezeWallTabs');
const friezeSearchInput = document.getElementById('friezeSearchInput');
const friezeList = document.getElementById('friezeList');
const treasuresGrid = document.getElementById('treasuresGrid');
const timelineTrack = document.getElementById('timelineTrack');
const terrainCardsGrid = document.getElementById('terrainCardsGrid');
const vtmMapFrame = document.getElementById('vtmMapFrame');

const sunbeamRange = document.getElementById('sunbeamRange');
const simBeamPoly = document.getElementById('simBeamPoly');
const simBeamCore = document.getElementById('simBeamCore');
const simSunHalo = document.getElementById('simSunHalo');
const simSunOrb = document.getElementById('simSunOrb');
const simCenotaphSpot = document.getElementById('simCenotaphSpot');
const simTimeDisplay = document.getElementById('simTimeDisplay');
const simAngleDisplay = document.getElementById('simAngleDisplay');
const simStatusBadge = document.getElementById('simStatusBadge');

const siteLightbox = document.getElementById('siteLightbox');
const siteLightboxTitle = document.getElementById('siteLightboxTitle');
const siteLightboxImg = document.getElementById('siteLightboxImg');
const siteLightboxMeta = document.getElementById('siteLightboxMeta');
const siteLightboxText = document.getElementById('siteLightboxText');
const siteEmbedDialog = document.getElementById('siteEmbedDialog');

// Light-dismiss fallback for <dialog closedby="any">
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

function openLightbox(imgSrc, title, meta, text) {
  siteLightboxImg.src = imgSrc;
  siteLightboxImg.alt = title;
  siteLightboxTitle.textContent = title;
  siteLightboxMeta.textContent = meta || '';
  siteLightboxText.textContent = text || '';
  siteLightbox.showModal();
}

function renderArchitecture() {
  const ns = 'http://www.w3.org/2000/svg';
  cutawayHotspots.innerHTML = '';

  ARCHITECTURAL_ELEMENTS.forEach((el) => {
    const active = el.id === selectedArchId;
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', 'arch-hotspot');
    g.setAttribute('role', 'button');
    g.setAttribute('tabindex', '0');
    g.setAttribute('aria-pressed', String(active));
    g.setAttribute('aria-label', `${el.num}. ${lang === 'af' ? el.af : el.en}`);

    const ring = document.createElementNS(ns, 'circle');
    ring.setAttribute('cx', String(el.cx));
    ring.setAttribute('cy', String(el.cy));
    ring.setAttribute('r', '19');
    ring.setAttribute('class', 'hotspot-ring');

    const dot = document.createElementNS(ns, 'circle');
    dot.setAttribute('cx', String(el.cx));
    dot.setAttribute('cy', String(el.cy));
    dot.setAttribute('r', '13.5');
    dot.setAttribute('class', 'hotspot-dot');

    const num = document.createElementNS(ns, 'text');
    num.setAttribute('x', String(el.cx));
    num.setAttribute('y', String(el.cy + 4));
    num.setAttribute('text-anchor', 'middle');
    num.setAttribute('fill', '#ffffff');
    num.setAttribute('font-size', '11');
    num.setAttribute('font-weight', '800');
    num.setAttribute('pointer-events', 'none');
    num.textContent = String(el.num);

    g.append(ring, dot, num);
    g.addEventListener('click', () => {
      selectedArchId = el.id;
      renderArchitecture();
    });
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectedArchId = el.id;
        renderArchitecture();
      }
    });
    cutawayHotspots.appendChild(g);
  });

  cutawayPills.innerHTML = ARCHITECTURAL_ELEMENTS.map(
    (el) => `
      <button type="button" class="cutaway-pill" data-arch-id="${el.id}" aria-pressed="${el.id === selectedArchId}">
        ${el.num}. ${lang === 'af' ? el.af : el.en}
      </button>`
  ).join('');

  const cur = ARCHITECTURAL_ELEMENTS.find((e) => e.id === selectedArchId) || ARCHITECTURAL_ELEMENTS[0];
  document.getElementById('archDetailImg').src = cur.img;
  document.getElementById('archDetailImg').alt = lang === 'af' ? cur.af : cur.en;
  document.getElementById('archZoneBadge').textContent = lang === 'af' ? cur.zoneAf : cur.zoneEn;
  document.getElementById('archDimBadge').textContent = lang === 'af' ? cur.dimensionsAf : cur.dimensionsEn;
  document.getElementById('archTitle').textContent = `${cur.num}. ${lang === 'af' ? cur.af : cur.en}`;
  document.getElementById('archCreator').textContent = lang === 'af' ? cur.creatorAf : cur.creatorEn;
  document.getElementById('archSummary').textContent = lang === 'af' ? cur.summaryAf : cur.summaryEn;
  const facts = lang === 'af' ? cur.factsAf : cur.factsEn;
  document.getElementById('archFacts').innerHTML = facts.map((f) => `<li>${f}</li>`).join('');
  document.getElementById('archLocateBtn').dataset.pin = String(cur.landmarkId);
}

function getFilteredFrieze() {
  const q = friezeSearch.trim().toLowerCase();
  return FRIEZE_PANELS.filter((p) => {
    if (selectedWall !== 'all' && p.wall !== selectedWall) return false;
    if (!q) return true;
    return (
      String(p.num) === q ||
      p.af.toLowerCase().includes(q) ||
      p.en.toLowerCase().includes(q) ||
      p.dateAf.toLowerCase().includes(q)
    );
  });
}

function renderFrieze() {
  const t = I18N[lang];
  friezeWallTabs.innerHTML = t.walls
    .map(
      (w) =>
        `<button type="button" class="wall-tab" data-wall="${w.id}" aria-pressed="${selectedWall === w.id}">${w.label}</button>`
    )
    .join('');

  const panels = getFilteredFrieze();
  friezeList.innerHTML = panels
    .map(
      (p) => `
      <button type="button" class="frieze-tile" data-frieze-num="${p.num}" aria-pressed="${p.num === selectedFriezeNum}" role="option" aria-selected="${p.num === selectedFriezeNum}">
        <span class="frieze-tile-num">#${p.num} • ${lang === 'af' ? p.dateAf : p.dateEn}</span>
        <span class="frieze-tile-title">${lang === 'af' ? p.af : p.en}</span>
      </button>`
    )
    .join('');

  const cur = FRIEZE_PANELS.find((p) => p.num === selectedFriezeNum) || FRIEZE_PANELS[0];
  document.getElementById('friezeImg').src = cur.img;
  document.getElementById('friezeImg').alt = lang === 'af' ? cur.af : cur.en;
  document.getElementById('friezeNumBadge').textContent =
    lang === 'af' ? `Paneel #${cur.num} / 27` : `Panel #${cur.num} / 27`;
  document.getElementById('friezeWallBadge').textContent = lang === 'af' ? cur.wallAf : cur.wallEn;
  document.getElementById('friezeDateBadge').textContent = lang === 'af' ? cur.dateAf : cur.dateEn;
  document.getElementById('friezeTitle').textContent = `${cur.num}. ${lang === 'af' ? cur.af : cur.en}`;
  document.getElementById('friezeDesc').textContent = lang === 'af' ? cur.descAf : cur.descEn;
  document.getElementById('friezeCounter').textContent = `${cur.num} / 27`;
}

function updateSunbeamSimulation(offsetMin) {
  const m = Number(offsetMin);
  const totalMin = 12 * 60 + m;
  const hh = String(Math.floor(totalMin / 60)).padStart(2, '0');
  const mm = String(totalMin % 60).padStart(2, '0');

  const angleDeg = (m * 0.72).toFixed(1);
  const sunX = 270 - m * 4.8;
  const sunY = 28 + Math.abs(m) * 0.45;
  // Beam travels through top aperture (x=270, y=52) toward Cenotaph at y=282
  const shiftFloorX = m * 5.2;
  const targetX = 270 + shiftFloorX;
  const aligned = Math.abs(m) <= 2;

  simSunHalo.setAttribute('cx', String(sunX));
  simSunHalo.setAttribute('cy', String(sunY));
  simSunOrb.setAttribute('cx', String(sunX));
  simSunOrb.setAttribute('cy', String(sunY));

  simBeamPoly.setAttribute('points', `264,52 276,52 ${targetX + 34},282 ${targetX - 34},282`);
  simBeamPoly.setAttribute('fill', aligned ? 'rgba(226,174,72,0.44)' : 'rgba(226,174,72,0.18)');
  simBeamCore.setAttribute('x2', String(targetX));
  simBeamCore.setAttribute('stroke-opacity', aligned ? '0.95' : '0.45');

  simCenotaphSpot.setAttribute('cx', String(targetX));
  simCenotaphSpot.setAttribute('opacity', Math.abs(m) < 9 ? '0.95' : '0.28');

  simTimeDisplay.textContent = lang === 'af' ? `16 Des • ${hh}:${mm}` : `16 Dec • ${hh}:${mm}`;
  simAngleDisplay.textContent =
    lang === 'af'
      ? `Sonhoek: ${angleDeg}° • ${aligned ? 'Aten-sonkol loodreg op Senotaaf' : 'Straal beweeg oos/wes oor vloer'}`
      : `Solar angle: ${angleDeg}° • ${aligned ? 'Direct alignment on Cenotaph inscription' : 'Ray shifts across chamber floor'}`;

  simStatusBadge.className = `sunbeam-status ${aligned ? 'is-aligned' : ''}`;
  simStatusBadge.textContent = aligned
    ? lang === 'af'
      ? '★ Presiese 12:00 Belyning'
      : '★ Exact Noon Alignment'
    : lang === 'af'
      ? 'Buite 12:00 Venster'
      : 'Off-Noon Transit';
}

function renderTreasures() {
  const t = I18N[lang];
  treasuresGrid.innerHTML = CENOTAPH_TREASURES.map(
    (item) => `
      <article class="treasure-card">
        <img src="${item.img}" alt="${lang === 'af' ? item.titleAf : item.titleEn}" width="1280" height="800" loading="lazy">
        <div class="treasure-card-body">
          <span class="meta-badge meta-badge--accent" style="align-self:flex-start;">${lang === 'af' ? item.badgeAf : item.badgeEn}</span>
          <h3>${lang === 'af' ? item.titleAf : item.titleEn}</h3>
          <p>${lang === 'af' ? item.summaryAf : item.summaryEn}</p>
          <button type="button" class="btn btn-outline-dark btn-sm open-treasure-btn" data-treasure-id="${item.id}">${t.readMore}</button>
        </div>
      </article>`
  ).join('');
}

function renderTimeline() {
  timelineTrack.innerHTML = TIMELINE_EVENTS.map(
    (ev) => `
      <article class="timeline-item">
        <span class="timeline-year">${ev.year}</span>
        <h3>${lang === 'af' ? ev.af : ev.en}</h3>
        <p>${lang === 'af' ? ev.descAf : ev.descEn}</p>
      </article>`
  ).join('');
}

function renderTerrainCards() {
  const t = I18N[lang];
  const items = TERRAIN_SHOWCASE_IDS.map((id) => LANDMARKS.find((l) => l.id === id)).filter(Boolean);
  terrainCardsGrid.innerHTML = items
    .map(
      (item) => `
      <article class="terrain-card">
        <img src="${item.img}" alt="${lang === 'af' ? item.af : item.en}" width="1280" height="853" loading="lazy">
        <div class="terrain-card-body">
          <div class="meta-badges">
            <span class="meta-badge meta-badge--accent">#${item.id}</span>
            <span class="meta-badge">${item.era}</span>
          </div>
          <h3>${lang === 'af' ? item.af : item.en}</h3>
          <p>${lang === 'af' ? item.descAf : item.descEn}</p>
          <button type="button" class="btn btn-amber btn-sm locate-pin-btn" data-pin="${item.id}">${t.locateOnMap}</button>
        </div>
      </article>`
    )
    .join('');
}

vtmMapFrame?.addEventListener('load', () => {
  mapFrameReady = true;
  vtmMapFrame.contentWindow?.postMessage({ type: 'VTM_SET_LANG', lang }, '*');
  if (pendingMapPin) {
    vtmMapFrame.contentWindow?.postMessage({ type: 'VTM_SELECT_PIN', id: pendingMapPin }, '*');
    pendingMapPin = null;
  }
});

function focusMapPin(pinId) {
  const section = document.getElementById('terreinkaart');
  section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const id = Number(pinId);
  if (mapFrameReady && vtmMapFrame?.contentWindow) {
    vtmMapFrame.contentWindow.postMessage({ type: 'VTM_SELECT_PIN', id }, '*');
  } else {
    pendingMapPin = id;
  }
}

function applySiteLanguage(nextLang) {
  lang = nextLang;
  document.documentElement.lang = lang;
  const t = I18N[lang];
  document.title = t.pageTitle;
  friezeSearchInput.placeholder = t.friezeSearchPlaceholder;

  document.getElementById('siteLangAf').setAttribute('aria-pressed', String(lang === 'af'));
  document.getElementById('siteLangEn').setAttribute('aria-pressed', String(lang === 'en'));

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (t[key]) node.textContent = t[key];
  });

  renderArchitecture();
  renderFrieze();
  updateSunbeamSimulation(sunbeamRange.value);
  renderTreasures();
  renderTimeline();
  renderTerrainCards();

  if (mapFrameReady && vtmMapFrame?.contentWindow) {
    vtmMapFrame.contentWindow.postMessage({ type: 'VTM_SET_LANG', lang }, '*');
  }
}

// Language buttons with progressive View Transitions API
function switchLanguage(nextLang) {
  if (nextLang === lang) return;
  if (document.startViewTransition) {
    document.startViewTransition(() => applySiteLanguage(nextLang));
  } else {
    applySiteLanguage(nextLang);
  }
}

document.getElementById('siteLangAf').addEventListener('click', () => switchLanguage('af'));
document.getElementById('siteLangEn').addEventListener('click', () => switchLanguage('en'));

// Mobile Nav Toggle
const mobileNavToggle = document.getElementById('mobileNavToggle');
const mobileNavPanel = document.getElementById('mobileNavPanel');
mobileNavToggle.addEventListener('click', () => {
  const open = mobileNavPanel.hidden;
  mobileNavPanel.hidden = !open;
  mobileNavToggle.setAttribute('aria-expanded', String(open));
});
mobileNavPanel.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    mobileNavPanel.hidden = true;
    mobileNavToggle.setAttribute('aria-expanded', 'false');
  }
});

// Architectural Cutaway Controls
cutawayPills.addEventListener('click', (e) => {
  const btn = e.target.closest('.cutaway-pill');
  if (!btn) return;
  selectedArchId = btn.dataset.archId;
  renderArchitecture();
});

document.getElementById('archPrevBtn').addEventListener('click', () => {
  const idx = ARCHITECTURAL_ELEMENTS.findIndex((e) => e.id === selectedArchId);
  const prevIdx = (idx - 1 + ARCHITECTURAL_ELEMENTS.length) % ARCHITECTURAL_ELEMENTS.length;
  selectedArchId = ARCHITECTURAL_ELEMENTS[prevIdx].id;
  renderArchitecture();
});

document.getElementById('archNextBtn').addEventListener('click', () => {
  const idx = ARCHITECTURAL_ELEMENTS.findIndex((e) => e.id === selectedArchId);
  const nextIdx = (idx + 1) % ARCHITECTURAL_ELEMENTS.length;
  selectedArchId = ARCHITECTURAL_ELEMENTS[nextIdx].id;
  renderArchitecture();
});

document.getElementById('archZoomBtn').addEventListener('click', () => {
  const cur = ARCHITECTURAL_ELEMENTS.find((e) => e.id === selectedArchId);
  if (cur) {
    openLightbox(
      cur.img,
      `${cur.num}. ${lang === 'af' ? cur.af : cur.en}`,
      lang === 'af' ? cur.dimensionsAf : cur.dimensionsEn,
      lang === 'af' ? cur.summaryAf : cur.summaryEn
    );
  }
});

// Frieze Controls
friezeWallTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.wall-tab');
  if (!btn) return;
  selectedWall = btn.dataset.wall;
  const visible = getFilteredFrieze();
  if (visible.length && !visible.some((p) => p.num === selectedFriezeNum)) {
    selectedFriezeNum = visible[0].num;
  }
  renderFrieze();
});

friezeSearchInput.addEventListener('input', (e) => {
  friezeSearch = e.target.value;
  const visible = getFilteredFrieze();
  if (visible.length && !visible.some((p) => p.num === selectedFriezeNum)) {
    selectedFriezeNum = visible[0].num;
  }
  renderFrieze();
});

friezeList.addEventListener('click', (e) => {
  const tile = e.target.closest('.frieze-tile');
  if (!tile) return;
  selectedFriezeNum = Number(tile.dataset.friezeNum);
  renderFrieze();
});

document.getElementById('friezePrevBtn').addEventListener('click', () => {
  selectedFriezeNum = selectedFriezeNum > 1 ? selectedFriezeNum - 1 : 27;
  renderFrieze();
});
document.getElementById('friezeNextBtn').addEventListener('click', () => {
  selectedFriezeNum = selectedFriezeNum < 27 ? selectedFriezeNum + 1 : 1;
  renderFrieze();
});

document.getElementById('friezeZoomBtn').addEventListener('click', () => {
  const cur = FRIEZE_PANELS.find((p) => p.num === selectedFriezeNum);
  if (cur) {
    openLightbox(
      cur.img,
      `#${cur.num} ${lang === 'af' ? cur.af : cur.en}`,
      `${lang === 'af' ? cur.wallAf : cur.wallEn} • ${lang === 'af' ? cur.dateAf : cur.dateEn}`,
      lang === 'af' ? cur.descAf : cur.descEn
    );
  }
});

// Sunbeam Simulator
sunbeamRange.addEventListener('input', (e) => updateSunbeamSimulation(e.target.value));
document.getElementById('snapNoonBtn').addEventListener('click', () => {
  sunbeamRange.value = '0';
  updateSunbeamSimulation(0);
});
document.getElementById('openSunbeamPhotoBtn').addEventListener('click', () => {
  openLightbox(
    'assets/images/monument/luikstraal-sunbeam.jpg',
    lang === 'af' ? 'Die 16 Desember 12:00 Sonstraal op die Senotaaf' : 'The 16 December Noon Sunbeam on the Cenotaph',
    lang === 'af' ? 'Senotaafsaal • 16 Desember 12:00' : 'Cenotaph Hall • 16 December 12:00',
    lang === 'af'
      ? 'Egte foto van die middagsonstraal wat deur die koepelopening op “Ons vir jou, Suid-Afrika” val.'
      : 'Photograph of the noon sunlight ray striking “Ons vir jou, Suid-Afrika” on the red granite Cenotaph.'
  );
});

// Treasures & Special Modals
treasuresGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.open-treasure-btn');
  if (!btn) return;
  const item = CENOTAPH_TREASURES.find((tr) => tr.id === btn.dataset.treasureId);
  if (!item) return;
  openLightbox(
    item.img,
    lang === 'af' ? item.titleAf : item.titleEn,
    lang === 'af' ? item.badgeAf : item.badgeEn,
    `${lang === 'af' ? item.summaryAf : item.summaryEn} ${lang === 'af' ? item.detailsAf : item.detailsEn}`
  );
});

document.getElementById('openFakModalBtn').addEventListener('click', () => {
  openLightbox(
    'assets/images/artefacts/fak-kunsgalery.jpg',
    I18N[lang].fakGalleryTitle,
    'Senotaafsaal • FAK-VTM',
    `${I18N[lang].fakGalleryText} marizemoller@kultuurtuiste.org.za.`
  );
});

document.getElementById('openRetiefModalBtn').addEventListener('click', () => {
  openLightbox(
    'assets/images/artefacts/retief-table.jpg',
    lang === 'af' ? 'Piet Retief se Tafel, Waterfles & Gebedsboeke' : 'Piet Retief’s Table, Water Flask & Prayer Books',
    'Vrijheidsreis-museum (#63)',
    I18N[lang].vrijP2
  );
});

// Embedded Map Pin Deep-Links
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.locate-pin-btn');
  if (!btn || !btn.dataset.pin) return;
  focusMapPin(Number(btn.dataset.pin));
});

// Embed Modal
document.getElementById('siteEmbedBtn').addEventListener('click', () => {
  siteEmbedDialog.showModal();
});

document.getElementById('siteCopyEmbedBtn').addEventListener('click', async () => {
  const code = document.getElementById('siteEmbedCode').innerText;
  try {
    await navigator.clipboard.writeText(code);
    document.getElementById('siteCopyEmbedBtn').textContent = I18N[lang].copiedBtn;
    setTimeout(() => {
      document.getElementById('siteCopyEmbedBtn').textContent = I18N[lang].copyCodeBtn;
    }, 2000);
  } catch {
    // Clipboard unavailable
  }
});

// Initialize default Afrikaans experience
applySiteLanguage('af');
