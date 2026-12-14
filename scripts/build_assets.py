#!/usr/bin/env python3
"""
Repeatable asset builder for Voortrekkermonument — Ontdek Jou Erfenis & Interactive Map.
1. Copies user-uploaded signboard photographs into assets/images/signboard/
2. Extracts the 2894x3981 map illustration from 2025-Terreinkaart.pdf and masks the top legend cleanly
3. Downloads & optimizes VTM official + Wikimedia Commons photographs locally so GitHub Pages is 100% self-hosted
"""

import io
import json
import os
import urllib.request
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps
import re

ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "assets" / "images"
UPLOAD_DIR = Path("/home/antigravity/upload/dd8264d7-10bb-4b66-9e43-9f7531edc209")

UA = "VTMHeritageProject/1.0 (https://github.com/Nageljakes/vtm)"

SIGNBOARD_FILES = {
    "20261214_062514.jpg": "signboard-top-af.jpg",
    "20261214_062518.jpg": "signboard-bottom-en.jpg",
    "20261214_062524.jpg": "signboard-map-closeup.jpg",
    "20261214_062528.jpg": "signboard-full-portrait.jpg",
}

REMOTE_IMAGES = {
    # Monument & Exterior Architecture
    "monument/vtm-logo.png": "https://vtm.org.za/wp-content/uploads/2021/09/vtmfn.png",
    "monument/hero-monument.jpg": "https://vtm.org.za/wp-content/uploads/2021/10/Monument-1.jpg",
    "monument/monument-exterior-main.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Voortrekker_Monument%2C_Pretoria_%2801%29.jpg/1280px-Voortrekker_Monument%2C_Pretoria_%2801%29.jpg",
    "monument/architecture-aerial.jpg": "https://vtm.org.za/wp-content/uploads/2021/10/DJI_0963-scaled.jpg",
    "monument/entrance-buffalo.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Voortrekker_monument_l%27entr%C3%A9e_du_b%C3%A2timent%2C_Pretoria.jpg/1280px-Voortrekker_monument_l%27entr%C3%A9e_du_b%C3%A2timent%2C_Pretoria.jpg",
    "monument/buffalo-keystone-closeup.jpg": "https://afrikanergeskiedenis.co.za/wp-content/uploads/2021/04/buffelkop.jpg",
    "monument/hoeksteen-1938.jpg": "https://afrikanergeskiedenis.co.za/wp-content/uploads/2021/04/hoeksteen.jpg",
    "monument/assegai-gate-stairs.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Pretoria_Voortrekker_Monument_Northern_staircase.jpg/1280px-Pretoria_Voortrekker_Monument_Northern_staircase.jpg",
    "monument/heldesaal-oculus.jpg": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Entrance_at_Voortrekker_Monument.jpg",
    "monument/woman-and-children.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Voortrekker_Monument_Outside_Statue.jpg/1280px-Voortrekker_Monument_Outside_Statue.jpg",
    "monument/corner-figure-pretorius.jpg": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Statue_Andries_Pretorius_Voortrekker_Monument.jpg",
    "monument/laager-wall.jpg": "https://upload.wikimedia.org/wikipedia/commons/0/01/Voortrekker_Monument_Laager.JPG",
    "monument/ox-wagon-relief.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Relief_of_an_ox-wagon%2C_Voortrekker_Monument.jpg/1280px-Relief_of_an_ox-wagon%2C_Voortrekker_Monument.jpg",
    "monument/roof-arches.jpg": "https://upload.wikimedia.org/wikipedia/commons/8/89/Outside_arches_of_the_Voortrekker_Monument.jpg",
    "monument/dome-interior.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Pretoria_Voortrekker_Monument_Dome_seen_from_the_inside.jpg/1280px-Pretoria_Voortrekker_Monument_Dome_seen_from_the_inside.jpg",
    "monument/dome-oculus-view.jpg": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Voortrekker_Monument%2C_interior_from_above.jpg",
    "monument/belgian-window.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Pretoria_Voortrekker_Monument_Southern_window_and_relief.jpg/1280px-Pretoria_Voortrekker_Monument_Southern_window_and_relief.jpg",
    "monument/heldesaal.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/Heldesaal-1.jpg",
    "monument/senotaaf-hall.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/Senotaaf-3.jpg",
    "monument/senotaaf-crowd.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/Senotaaf-1.jpg",
    "monument/luikstraal-sunbeam.jpg": "https://upload.wikimedia.org/wikipedia/commons/8/86/Luikstraal%2C_Voortrekkermonument%2C_Pretoria%2C_Suid-Afrika.jpg",
    "monument/vow-stone.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Die_Gelofte_VoortrekkerMonument.JPG/1280px-Die_Gelofte_VoortrekkerMonument.JPG",
    "monument/pretoria-staircase-view.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Pretoria_View_of_Central_Pretoria_from_the_bottom_of_the_Voortrekker_Monument_staircase.jpg/1280px-Pretoria_View_of_Central_Pretoria_from_the_bottom_of_the_Voortrekker_Monument_staircase.jpg",
    "monument/monument-1949-painting.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Voortrekker_Monument_By_Sara_Buijskes_1949.jpg/1280px-Voortrekker_Monument_By_Sara_Buijskes_1949.jpg",

    # Frieze Panels (matched Wikimedia Commons color photographs; remaining panels extracted from VTM-Guide-English.pdf)
    "frieze/panel-01.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/2014-11-19_Marmorrelief_Voortrekker_Monument_Pretoria_01_anagoria.JPG/1280px-2014-11-19_Marmorrelief_Voortrekker_Monument_Pretoria_01_anagoria.JPG",
    "frieze/panel-05.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/2014-11-19_Marmorrelief_Voortrekker_Monument_Pretoria_04_anagoria.JPG/1280px-2014-11-19_Marmorrelief_Voortrekker_Monument_Pretoria_04_anagoria.JPG",
    "frieze/panel-07.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/2014-11-19_Marmorrelief_Voortrekker_Monument_Pretoria_05_anagoria.JPG/1280px-2014-11-19_Marmorrelief_Voortrekker_Monument_Pretoria_05_anagoria.JPG",
    "frieze/panel-08.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/2014-11-19_Marmorrelief_Voortrekker_Monument_Pretoria_06_anagoria.JPG/1280px-2014-11-19_Marmorrelief_Voortrekker_Monument_Pretoria_06_anagoria.JPG",
    "frieze/panel-12.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Dingaan_en_Retief%2C_paneel_12%2C_Voortrekkermonument.jpg/1280px-Dingaan_en_Retief%2C_paneel_12%2C_Voortrekkermonument.jpg",
    "frieze/panel-14.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Historical_Frieze_of_the_Weenen_Massacre_..._%2852706369726%29.jpg/1280px-Historical_Frieze_of_the_Weenen_Massacre_..._%2852706369726%29.jpg",
    "frieze/panel-16.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/2014-11-19_Marmorrelief_Voortrekker_Monument_Pretoria_08_anagoria.JPG/1280px-2014-11-19_Marmorrelief_Voortrekker_Monument_Pretoria_08_anagoria.JPG",
    "frieze/panel-27.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Sandrivierkonvensie%2C_paneel_27%2C_Voortrekkermonument%2C_a.jpg/1280px-Sandrivierkonvensie%2C_paneel_27%2C_Voortrekkermonument%2C_a.jpg",

    # Cenotaph Artefacts, Tapestries & Vrijheidsreis Museum
    "artefacts/ossewaens.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/Ossewaens.jpg",
    "artefacts/laas-wa.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/Laas-wa.jpg",
    "artefacts/grietjie-cannon.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/Grietjie.jpg",
    "artefacts/voorwerpe.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/Voorwerpe.jpg",
    "artefacts/bloedrivier-tapisserie.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/Bloedrivier-Tapisserie.jpg",
    "artefacts/oor-die-drakensberg.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/Oor-die-Drakensberg.jpg",
    "artefacts/fak-kunsgalery.jpg": "https://vtm.org.za/wp-content/uploads/2023/07/kundramus1.jpg",
    "artefacts/vrijheidsreis-1.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/Vrijheidsreis-1.jpg",
    "artefacts/vrijheidsreis-2.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/Vrijheidsreis-2.jpg",
    "artefacts/retief-table.jpg": "https://vtm.org.za/wp-content/uploads/2022/06/Piet-Retief-tafel-watervles-en-gebedsboeke.jpg",
    "artefacts/uitstalling-1.jpg": "https://vtm.org.za/wp-content/uploads/2022/06/Uitstalling-1e.jpg",
    "artefacts/uitstalling-3.jpg": "https://vtm.org.za/wp-content/uploads/2022/06/Uitstalling-3e.jpg",
    "artefacts/vtm-gids.jpg": "https://vtm.org.za/wp-content/uploads/2025/10/Gids-bemarking.jpg",
    "artefacts/eternal-flame-hall.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Voortrekker_Monument-012.jpg/1280px-Voortrekker_Monument-012.jpg",
    "artefacts/cenotaph-flags.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Voortrekker_Monument-014.jpg/1280px-Voortrekker_Monument-014.jpg",

    # Rest of Terrain & Precincts (1–87)
    "terrain/dorslandtrek.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/Dorslandtrek-gedenkteken.jpg",
    "terrain/saw-wall.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/SAW-soldate-gedenkmuur.jpg",
    "terrain/getemde-vryheid.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/Getemde-Vryheid.jpg",
    "terrain/klipstapel-1938.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/Klipstapel-1.jpg",
    "terrain/trekroetetuin-1.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/Trek1.jpg",
    "terrain/trekroetetuin-2.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/trek2.jpg",
    "terrain/trekroetetuin-5.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/trek5.jpg",
    "terrain/zulu-hut.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Pretoria_Voortrekker_Monument_Zulu_Hut.jpg/1280px-Pretoria_Voortrekker_Monument_Zulu_Hut.jpg",
    "terrain/fort-schanskop.jpg": "https://vtm.org.za/wp-content/uploads/2022/05/FS14.jpg",
    "terrain/fort-schanskop-arcade.jpg": "https://upload.wikimedia.org/wikipedia/commons/6/64/Fort_Schanskop.jpg",
    "terrain/fort-abo.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/ABO-1.jpg",
    "terrain/fort-amphi.jpg": "https://vtm.org.za/wp-content/uploads/2023/10/Fort-Schanskop-Amfi-4.jpg",
    "terrain/kruger-sterftekamer.jpg": "https://vtm.org.za/wp-content/uploads/2024/07/CQ5R3880-scaled.jpg",
    "terrain/lewende-laer.jpg": "https://vtm.org.za/wp-content/uploads/2023/07/LL2-e1689861924557.jpg",
    "terrain/pionierswerf.jpg": "https://vtm.org.za/wp-content/uploads/2023/07/pionier1.jpg",
    "terrain/transvaal-voortrekkers.jpg": "https://vtm.org.za/wp-content/uploads/2023/07/tvm1.jpg",
    "terrain/toekomsbou-teater.jpg": "https://vtm.org.za/wp-content/uploads/2025/07/TMT1.jpg",
    "terrain/troostuin.jpg": "https://vtm.org.za/wp-content/uploads/2023/07/gedenktuin2.jpg",
    "terrain/chapel.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Pretoria_Voortrekker_Monument_Chapel_seen_from_the_north.jpg/1280px-Pretoria_Voortrekker_Monument_Chapel_seen_from_the_north.jpg",
    "terrain/skool-op-wiele.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Pretoria_Voortrekker_Monument_seen_from_Skool_op_Wiele.jpg/1280px-Pretoria_Voortrekker_Monument_seen_from_Skool_op_Wiele.jpg",
    "terrain/koevoet-wall.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Koevoet_Wall_of_Remembrance_01.jpg/1280px-Koevoet_Wall_of_Remembrance_01.jpg",
    "terrain/communion-oxwagon.jpg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Pretoria_Voortrekker_Monument_Communion_oxwagon.jpg/1280px-Pretoria_Voortrekker_Monument_Communion_oxwagon.jpg",
    "terrain/veglaer-wagons.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Pretoria_Transvaal_Voortrekkers_Museum_Oxwagons_01.jpg/1280px-Pretoria_Transvaal_Voortrekkers_Museum_Oxwagons_01.jpg",
    "terrain/danie-theron.jpg": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Danie_Theron_-_Fort_Skankop.jpeg",
    "terrain/tanganyika-monument.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Scale_Replica_Trek_Monument_Tanzania_VTM.jpg/1280px-Scale_Replica_Trek_Monument_Tanzania_VTM.jpg",
    "terrain/operation-savannah.jpg": "https://upload.wikimedia.org/wikipedia/commons/0/00/Ebodead.jpg",
    "terrain/sadf-garden.jpg": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Garden_of_Remembrance_VTM_01.jpg",
}


def download_bytes(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read()


def copy_signboards(manifest: dict):
    out_dir = IMG_DIR / "signboard"
    out_dir.mkdir(parents=True, exist_ok=True)
    for src_name, dst_name in SIGNBOARD_FILES.items():
        dst = out_dir / dst_name
        src = UPLOAD_DIR / src_name
        if dst.exists() and dst.stat().st_size > 4000:
            with Image.open(dst) as im:
                manifest[f"assets/images/signboard/{dst_name}"] = {"w": im.width, "h": im.height}
            continue
        if not src.exists():
            continue
        with Image.open(src) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            im.save(dst, "JPEG", quality=86, optimize=True)
            manifest[f"assets/images/signboard/{dst_name}"] = {"w": im.width, "h": im.height}
            print(f"[signboard] {dst_name}: {im.size}")


def build_official_maps(manifest: dict):
    map_dir = IMG_DIR / "map"
    map_dir.mkdir(parents=True, exist_ok=True)
    full_path = map_dir / "terreinkaart-full.jpg"
    clean_path = map_dir / "terreinkaart-clean.jpg"
    if full_path.exists() and clean_path.exists():
        with Image.open(full_path) as im:
            manifest["assets/images/map/terreinkaart-full.jpg"] = {"w": im.width, "h": im.height}
        with Image.open(clean_path) as im:
            manifest["assets/images/map/terreinkaart-clean.jpg"] = {"w": im.width, "h": im.height}
        return
    pdf_url = "https://vtm.org.za/wp-content/uploads/2026/08/2025-Terreinkaart.pdf"
    print(f"[map] Downloading {pdf_url} ...")
    pdf_bytes = download_bytes(pdf_url)
    start = pdf_bytes.find(b"\xff\xd8\xff")
    end = pdf_bytes.rfind(b"\xff\xd9") + 2
    assert start != -1 and end > start, "Could not locate embedded JPEG in 2025-Terreinkaart.pdf"

    raw_img = Image.open(io.BytesIO(pdf_bytes[start:end])).convert("RGB")
    print(f"[map] Extracted full JPEG size: {raw_img.size}")

    # Save full poster (with legends) resized smoothly to width 1800
    full_w = 1800
    full_h = round(raw_img.height * full_w / raw_img.width)
    full_img = raw_img.resize((full_w, full_h), Image.Resampling.LANCZOS)
    full_path = map_dir / "terreinkaart-full.jpg"
    full_img.save(full_path, "JPEG", quality=86, optimize=True)
    manifest["assets/images/map/terreinkaart-full.jpg"] = {"w": full_w, "h": full_h}

    # Crop vertical band containing the map illustration: y = 735 .. 2915 (2894 x 2180)
    y_top = 735
    y_bot = 2915
    clean = raw_img.crop((0, y_top, raw_img.width, y_bot))
    cw, ch = clean.size
    pix = clean.load()

    # Column ranges (in full width 2894) and their upper legend cutoff y in original coords -> shifted by y_top
    # We keep cutoff slightly ABOVE illustration items and sample pure green right below cutoff!
    # Verified boundaries from column scan:
    # x: 0..290 -> legend ends <= 1265; x: 290..580 -> <= 1055; x: 580..870 -> <= 1030;
    # x: 870..1445 -> <= 835; x: 1445..2025 -> <= 775; x: 2025..2312 -> <= 745; x: 2312..2894 -> <= 995
    # Column ranges (in full width 2894) and their verified green-gap cutoffs above map artwork:
    bands = [
        (0, 435, 1170, 1185, 1340),
        (435, 580, 1070, 1080, 1200),
        (580, 1160, 1065, 1070, 1125),
        (1160, 1730, 875, 885, 1050),
        (1730, 2175, 805, 810, 832),
        (2175, cw, 1015, 1020, 1085),
    ]

    # Precompute median green per x, then smooth horizontally over +/- 25px so no column seams appear
    col_greens = [None] * cw
    col_cuts = [0] * cw
    for x0, x1, cut_orig, s0_orig, s1_orig in bands:
        cut_y = max(0, cut_orig - y_top)
        s0 = max(0, s0_orig - y_top)
        s1 = min(ch - 1, s1_orig - y_top)
        for x in range(x0, min(x1, cw)):
            col_cuts[x] = cut_y
            samples = []
            for sy in range(s0, s1 + 1):
                r, g, b = pix[x, sy]
                if g > 135 and b < 75 and 80 < r < 165:
                    samples.append((r, g, b))
            if samples:
                samples.sort()
                col_greens[x] = samples[len(samples) // 2]
            else:
                t = x / cw
                col_greens[x] = (int(120 + 8 * t), int(166 + 6 * t), int(34 + 4 * t))

    smooth_greens = []
    for x in range(cw):
        lo = max(0, x - 28)
        hi = min(cw, x + 29)
        sr = sum(col_greens[k][0] for k in range(lo, hi)) // (hi - lo)
        sg = sum(col_greens[k][1] for k in range(lo, hi)) // (hi - lo)
        sb = sum(col_greens[k][2] for k in range(lo, hi)) // (hi - lo)
        smooth_greens.append((sr, sg, sb))

    # Smooth cut_y across band boundaries over +/- 12px
    smooth_cuts = []
    for x in range(cw):
        lo = max(0, x - 12)
        hi = min(cw, x + 13)
        smooth_cuts.append(sum(col_cuts[k] for k in range(lo, hi)) // (hi - lo))

    for x in range(cw):
        cut_y = smooth_cuts[x]
        base = smooth_greens[x]
        for y in range(cut_y):
            grad = 1.0 - max(0.0, (140 - y) / 140.0) * 0.055
            pix[x, y] = (int(base[0] * grad), int(base[1] * grad), int(base[2] * grad))
        for fy in range(14):
            yy = cut_y + fy
            if 0 <= yy < ch:
                alpha = fy / 14.0
                or_, og, ob = pix[x, yy]
                pix[x, yy] = (
                    int(base[0] * (1 - alpha) + or_ * alpha),
                    int(base[1] * (1 - alpha) + og * alpha),
                    int(base[2] * (1 - alpha) + ob * alpha),
                )

    # Also check bottom edge near corners (y_orig 2880..2915) for any top-clipping of English legend header
    # Scan bottom 35px: if bright white pixels appear (R>180, G>180, B>170), mask cleanly in green
    for x in range(cw):
        # sample green just above y = ch - 45
        sy = ch - 45
        samples = [pix[x, yy] for yy in range(max(0, sy - 20), sy) if pix[x, yy][1] > 135 and pix[x, yy][2] < 75]
        base = samples[len(samples) // 2] if samples else (120, 168, 35)
        for y in range(ch - 32, ch):
            r, g, b = pix[x, y]
            if r > 175 and g > 175 and b > 160:
                pix[x, y] = base

    out_w = 2200
    out_h = round(ch * out_w / cw)
    clean_resized = clean.resize((out_w, out_h), Image.Resampling.LANCZOS)
    clean_path = map_dir / "terreinkaart-clean.jpg"
    clean_resized.save(clean_path, "JPEG", quality=88, optimize=True)
    manifest["assets/images/map/terreinkaart-clean.jpg"] = {"w": out_w, "h": out_h}
    print(f"[map] Saved terreinkaart-clean.jpg: {clean_resized.size} ({clean_path.stat().st_size // 1024} KB)")


def download_remote_images(manifest: dict):
    for rel_path, url in REMOTE_IMAGES.items():
        dst = IMG_DIR / rel_path
        dst.parent.mkdir(parents=True, exist_ok=True)
        if dst.exists() and dst.stat().st_size > 4000:
            with Image.open(dst) as im:
                manifest[f"assets/images/{rel_path}"] = {"w": im.width, "h": im.height}
            print(f"[skip] {rel_path}")
            continue
        try:
            raw = download_bytes(url)
            if rel_path.endswith(".png"):
                with Image.open(io.BytesIO(raw)) as im:
                    if im.width > 1000:
                        nh = round(im.height * 1000 / im.width)
                        im = im.resize((1000, nh), Image.Resampling.LANCZOS)
                    im.save(dst, "PNG", optimize=True)
                    manifest[f"assets/images/{rel_path}"] = {"w": im.width, "h": im.height}
            else:
                with Image.open(io.BytesIO(raw)) as im:
                    im = ImageOps.exif_transpose(im).convert("RGB")
                    max_w = 1600 if "hero-monument" in rel_path else 1280
                    if im.width > max_w:
                        nh = round(im.height * max_w / im.width)
                        im = im.resize((max_w, nh), Image.Resampling.LANCZOS)
                    im.save(dst, "JPEG", quality=84, optimize=True)
                    manifest[f"assets/images/{rel_path}"] = {"w": im.width, "h": im.height}
            print(f"[ok] {rel_path}: {manifest[f'assets/images/{rel_path}']}")
        except Exception as exc:
            print(f"[ERROR] Failed {rel_path} ({url}): {exc}")
            raise


def generate_map_crops(manifest: dict):
    crops_dir = IMG_DIR / "map-crops"
    crops_dir.mkdir(parents=True, exist_ok=True)
    clean_path = IMG_DIR / "map" / "terreinkaart-clean.jpg"
    lm_path = ROOT / "js" / "data" / "landmarks.js"
    if not clean_path.exists() or not lm_path.exists():
        return
    crop_ids = [2, 8, 12, 17, 24, 25, 45, 53, 55, 65, 72, 77, 79, 87]
    missing = [lid for lid in crop_ids if not (crops_dir / f"landmark-{lid}.jpg").exists()]
    if not missing:
        for lid in crop_ids:
            p = crops_dir / f"landmark-{lid}.jpg"
            with Image.open(p) as im:
                manifest[f"assets/images/map-crops/landmark-{lid}.jpg"] = {"w": im.width, "h": im.height}
        return

    lm_text = lm_path.read_text(encoding="utf-8")
    coords = {
        int(m.group(1)): (float(m.group(2)), float(m.group(3)))
        for m in re.finditer(r"id:\s*(\d+),[\s\S]*?x:\s*([\d.]+),\s*y:\s*([\d.]+)", lm_text)
    }
    base_map = Image.open(clean_path).convert("RGBA")
    mw, mh = base_map.size
    crop_w, crop_h = 720, 405
    for lid in crop_ids:
        out_p = crops_dir / f"landmark-{lid}.jpg"
        if out_p.exists():
            with Image.open(out_p) as im:
                manifest[f"assets/images/map-crops/landmark-{lid}.jpg"] = {"w": im.width, "h": im.height}
            continue
        vx, vy = coords[lid]
        cx = int(round((vx / 1000.0) * mw))
        cy = int(round((vy / 753.0) * mh))
        left = max(0, min(mw - crop_w, cx - crop_w // 2))
        top = max(0, min(mh - crop_h, cy - crop_h // 2))
        cropped = base_map.crop((left, top, left + crop_w, top + crop_h)).copy()
        lx, ly = cx - left, cy - top
        overlay = Image.new("RGBA", cropped.size, (0, 0, 0, 0))
        odraw = ImageDraw.Draw(overlay)
        odraw.ellipse((lx - 32, ly - 32, lx + 32, ly + 32), fill=(214, 154, 45, 55), outline=(214, 154, 45, 220), width=4)
        odraw.ellipse((lx - 20, ly - 20, lx + 20, ly + 20), outline=(255, 244, 214, 235), width=2)
        combined = Image.alpha_composite(cropped, overlay).convert("RGB").resize((960, 540), Image.Resampling.LANCZOS)
        combined.save(out_p, "JPEG", quality=88, optimize=True)
        manifest[f"assets/images/map-crops/landmark-{lid}.jpg"] = {"w": 960, "h": 540}


def scan_all_local_images(manifest: dict):
    for p in sorted(IMG_DIR.rglob("*")):
        if p.is_file() and p.suffix.lower() in {".jpg", ".jpeg", ".png"}:
            rel = p.relative_to(ROOT).as_posix()
            if rel not in manifest:
                with Image.open(p) as im:
                    manifest[rel] = {"w": im.width, "h": im.height}


def main():
    manifest = {}
    copy_signboards(manifest)
    build_official_maps(manifest)
    download_remote_images(manifest)
    generate_map_crops(manifest)
    scan_all_local_images(manifest)
    sorted_manifest = dict(sorted(manifest.items()))
    (ROOT / "scripts" / "asset-manifest.json").write_text(json.dumps(sorted_manifest, indent=2) + "\n")
    print(f"Done! {len(sorted_manifest)} local image assets ready.")


if __name__ == "__main__":
    main()
