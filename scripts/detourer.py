#!/usr/bin/env python3
"""Crée des copies à fond transparent du logo et de la bannière officiels.

Les fichiers ORIGINAUX (public/brand/original/) ne sont jamais modifiés.
Le tracé lumineux crème est extrait par luminance : tout ce qui est plus
sombre que le motif de cubes du fond (luminance <= ~45) devient transparent,
la lueur garde une transparence progressive.

Usage :  python3 scripts/detourer.py
Nécessite Pillow (pip install pillow).
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "brand" / "original"
DST = ROOT / "public" / "brand"

SEUIL_FOND = 48      # luminance max du fond à cubes (mesurée : 45)
SEUIL_PLEIN = 228    # au-delà : opaque
GAMMA = 0.8          # < 1 : garde davantage de halo
CREME = (247, 240, 226)


def detourer(src: Path, dst: Path) -> None:
    im = Image.open(src).convert("RGB")
    out = Image.new("RGBA", im.size)
    src_px, out_px = im.load(), out.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b = src_px[x, y]
            lum = 0.299 * r + 0.587 * g + 0.114 * b
            a = (lum - SEUIL_FOND) / (SEUIL_PLEIN - SEUIL_FOND)
            a = max(0.0, min(1.0, a)) ** GAMMA
            # Teinte : crème, légèrement réchauffée par la couleur d'origine.
            t = min(1.0, lum / 255)
            col = tuple(int(CREME[i] * 0.75 + (r, g, b)[i] * 0.25 / max(t, 0.2)) for i in range(3))
            col = tuple(min(255, c) for c in col)
            out_px[x, y] = (*col, int(a * 255))
    out.save(dst, optimize=True)
    print(f"{src.name} -> {dst.relative_to(ROOT)} ({w}x{h})")


if __name__ == "__main__":
    detourer(SRC / "logo.png", DST / "logo-transparent.png")
    detourer(SRC / "banniere.png", DST / "banniere-transparente.png")
