"""Prepare production image assets from the supplied logo and portrait."""

from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps


ROOT = Path(__file__).resolve().parents[1]

BRAND_DIR = ROOT / "src" / "assets" / "brand"
IMAGE_DIR = ROOT / "src" / "assets" / "images"
PUBLIC_DIR = ROOT / "public"

BLUE = (20, 119, 204)
LIGHT = (244, 241, 236)
INK = (28, 27, 25)
MUTED = (103, 98, 91)


def ensure_within_root(path: Path) -> None:
    path.resolve().relative_to(ROOT)


def prepare_directories() -> None:
    for directory in (BRAND_DIR, IMAGE_DIR, PUBLIC_DIR):
        ensure_within_root(directory)
        directory.mkdir(parents=True, exist_ok=True)


def extract_logo_mask(source_logo: Path) -> Image.Image:
    logo = Image.open(source_logo).convert("RGBA")
    alpha = logo.getchannel("A")
    thresholded = alpha.point(lambda value: 255 if value >= 8 else 0)
    bbox = thresholded.getbbox()
    if bbox is None:
        raise RuntimeError("The supplied logo does not contain a visible alpha mask.")

    cropped_alpha = alpha.crop(bbox)
    cropped_alpha = cropped_alpha.point(lambda value: 0 if value < 8 else value)
    return cropped_alpha


def render_logo(mask: Image.Image, size: int, color: tuple[int, int, int]) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    usable = int(size * 0.82)
    ratio = min(usable / mask.width, usable / mask.height)
    target_size = (
        max(1, round(mask.width * ratio)),
        max(1, round(mask.height * ratio)),
    )
    resized_mask = mask.resize(target_size, Image.Resampling.LANCZOS)
    mark = Image.new("RGBA", target_size, (*color, 255))
    mark.putalpha(resized_mask)
    offset = ((size - target_size[0]) // 2, (size - target_size[1]) // 2)
    canvas.alpha_composite(mark, offset)
    return canvas


def render_app_icon(mask: Image.Image, size: int) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), (*LIGHT, 255))
    mark = render_logo(mask, int(size * 0.88), BLUE)
    offset = ((size - mark.width) // 2, (size - mark.height) // 2)
    canvas.alpha_composite(mark, offset)
    return canvas


def prepare_logo_assets(source_logo: Path) -> Image.Image:
    mask = extract_logo_mask(source_logo)

    blue_logo = render_logo(mask, 512, BLUE)
    dark_logo = render_logo(mask, 512, LIGHT)
    blue_logo.save(BRAND_DIR / "db-logo.png", optimize=True)
    dark_logo.save(BRAND_DIR / "db-logo-dark.png", optimize=True)

    render_logo(mask, 32, BLUE).save(PUBLIC_DIR / "favicon-32.png", optimize=True)
    render_app_icon(mask, 180).save(PUBLIC_DIR / "apple-touch-icon.png", optimize=True)
    render_app_icon(mask, 192).save(PUBLIC_DIR / "icon-192.png", optimize=True)
    render_app_icon(mask, 512).save(PUBLIC_DIR / "icon-512.png", optimize=True)

    return blue_logo


def prepare_portrait_assets(source_portrait: Path) -> Image.Image:
    portrait = Image.open(source_portrait)
    portrait = ImageOps.exif_transpose(portrait).convert("RGB")

    for width in (720, 1200):
        height = round(portrait.height * (width / portrait.width))
        resized = portrait.resize((width, height), Image.Resampling.LANCZOS)
        if width == 1200:
            resized.save(
                IMAGE_DIR / "davor-bazina-profile-1200.jpg",
                "JPEG",
                quality=86,
                optimize=True,
                progressive=True,
            )
        resized.save(
            IMAGE_DIR / f"davor-bazina-profile-{width}.webp",
            "WEBP",
            quality=84,
            method=6,
        )
        resized.save(
            IMAGE_DIR / f"davor-bazina-profile-{width}.avif",
            "AVIF",
            quality=54,
        )

    return portrait


def load_font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        Path(r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf"),
        Path(r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf"),
    ]
    for candidate in candidates:
        if candidate.exists():
            return ImageFont.truetype(candidate, size=size)
    return ImageFont.load_default()


def prepare_open_graph(logo: Image.Image, portrait: Image.Image) -> None:
    width, height = 1200, 630
    canvas = Image.new("RGB", (width, height), LIGHT)
    draw = ImageDraw.Draw(canvas)

    portrait_crop = ImageOps.fit(
        portrait,
        (410, height),
        method=Image.Resampling.LANCZOS,
        centering=(0.54, 0.34),
    )
    canvas.paste(portrait_crop, (790, 0))
    draw.rectangle((760, 0, 770, height), fill=BLUE)

    logo_small = logo.resize((86, 86), Image.Resampling.LANCZOS)
    canvas.paste(logo_small, (64, 54), logo_small)

    name_font = load_font(82, bold=True)
    title_font = load_font(31, bold=True)
    detail_font = load_font(21)

    draw.multiline_text(
        (64, 190),
        "Davor\nBazina",
        font=name_font,
        fill=INK,
        spacing=-8,
    )
    draw.text((67, 430), "Full-Stack Software Engineer", font=title_font, fill=INK)
    draw.text(
        (67, 492),
        "Frontend · Backend · Integrations · Production",
        font=detail_font,
        fill=MUTED,
    )
    draw.line((67, 552, 700, 552), fill=(217, 211, 202), width=2)
    draw.text((67, 572), "Croatia · Open to remote roles across Europe", font=detail_font, fill=MUTED)

    canvas.save(PUBLIC_DIR / "og-image.png", optimize=True)


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--logo", type=Path, required=True, help="Path to the source DB logo PNG.")
    parser.add_argument(
        "--portrait",
        type=Path,
        required=True,
        help="Path to the source portrait JPEG.",
    )
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    source_logo = args.logo.resolve()
    source_portrait = args.portrait.resolve()

    if not source_logo.is_file() or not source_portrait.is_file():
        raise FileNotFoundError("One or more supplied source images could not be found.")

    prepare_directories()
    logo = prepare_logo_assets(source_logo)
    portrait = prepare_portrait_assets(source_portrait)
    prepare_open_graph(logo, portrait)

    print("Prepared logo, portrait, favicon, app icon, and Open Graph assets.")


if __name__ == "__main__":
    main()
