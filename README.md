# Voortrekkermonument — Ontdek Jou Erfenis & Interaktiewe Terreinkaart (1–87)

Volledige tweetalige (**Afrikaans** & **English**) webherbou van [vtm.org.za/ontdek-jou-erfenis/](https://vtm.org.za/ontdek-jou-erfenis/) met ’n selfstandige, GitHub-gehoste interaktiewe terreinkaart vir al 87 bakens op Monumentkoppie.

## Regstreekse Webwerf & Kaart (GitHub Pages)

- **Volledige Erfeniswerf:** `https://nageljakes.github.io/vtm/`
- **Selfstandige Interaktiewe Kaart (1–87):** `https://nageljakes.github.io/vtm/map.html`

## Sluit die Interaktiewe Kaart op `vtm.org.za` in (`<iframe>`)

Plak die volgende HTML in enige WordPress / Avada-kodeblok op `vtm.org.za`:

```html
<iframe
  src="https://nageljakes.github.io/vtm/map.html?lang=af"
  title="Voortrekkermonument Interaktiewe Terreinkaart (1–87)"
  width="100%"
  height="720"
  style="border:0;border-radius:12px;"
  loading="lazy"
  allowfullscreen></iframe>
```

Opsionele URL-parameters:
- `?lang=af` of `?lang=en` — kies die begintal.
- `?pin=62` — fokus direk op enige baken `#1`–`#87`.

## Kenmerke

1. **12-Element Argitektuur-deursnit (`index.html`)**: Klikbare deursnit van Assegaaihek, 64-wa Walaer, Anton van Wouw se *Voortrekkervrou en Kinders*, gebeitelde Swartwildebeeste, vier 6-ton Hoekfigure, 1938-Hoeksteen, Graniet-Buffelkop, Water-chevronfries, Dubbelkoepel & 360° Dakgalery, Heldesaal, Senotaafsaal en Vrijheidsreis-museum.
2. **Al 27 Heldesaal Marmerfriespanele**: Kloksgewyse ontdekkingspaneel (`#1`–`#27`) met muurfilters (`Oos`, `Suid`, `Wes`, `Noordwes`), soektog, beeldhouernotas en vergrootfoto’s.
3. **16 Desember 12:00 Sonstraal-simulator**: Interaktiewe tydskaal (`11:30`–`12:30`) wat Gerard Moerdijk se *Aten*-sonkol-belyning op die Senotaaf (*“Ons vir jou, Suid-Afrika”*) wys, aangevul deur W.H. Coetzer se 15 tapisserieë (3,3 miljoen steke), *Grietjie*, die 1938 Ewige Vlam en *Vrijheidsreis*-skatte.
4. **3-Laag Interaktiewe Terreinkaart (`map.html`, 1–87)**:
   - **Amptelike Geïllustreerde Kaart**: Skoon hoë-resolusie uittreksel uit die amptelike Terreinkaart met gekalibreerde interaktiewe merkers (`#1`–`#87`).
   - **Skematiese Vektorkaart**: Vektoriële oorsig van die hele reservaat.
   - **Terreinbordfoto’s**: Die 4 oorspronklike terreinbordfoto’s met hoë-resolusie zoem.
   - **6 Geanimeerde Wandelroetes**, *Besoek/Visited*-merklys (`localStorage`), soektog en tweetalige geskiedkundige kaarte.

## Plaaslike Ontwikkeling & Bateaflaaie

```bash
python3 scripts/build_assets.py   # Herbou skoon terreinkaart + self-gehoste foto's
python3 -m http.server 8080       # Plaaslike voorskou op http://localhost:8080/
```
