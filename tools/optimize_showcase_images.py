"""Create lightweight WebP copies for the homepage showcase gallery."""

from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image, ImageOps


SUPPORTED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("source", type=Path)
    parser.add_argument("destination", type=Path)
    args = parser.parse_args()

    source_files = sorted(
        path
        for path in args.source.rglob("*")
        if path.is_file() and path.suffix.lower() in SUPPORTED_EXTENSIONS
    )
    args.destination.mkdir(parents=True, exist_ok=True)

    for index, source_path in enumerate(source_files, start=1):
        destination_path = args.destination / f"work-{index:02d}.webp"
        with Image.open(source_path) as image:
            image = ImageOps.exif_transpose(image).convert("RGB")
            image.thumbnail((1400, 1000), Image.Resampling.LANCZOS)
            image.save(destination_path, "WEBP", quality=82, method=6)
        print(f"{destination_path.name}\t{source_path.name}")

    print(f"Converted {len(source_files)} images")


if __name__ == "__main__":
    main()
