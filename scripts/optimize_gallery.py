from pathlib import Path
from typing import Iterable

from PIL import Image


MAX_DIMENSIONS = (2048, 2048)
JPEG_QUALITY = 80
SUPPORTED_EXTENSIONS = {".jpg", ".jpeg", ".png"}


def iter_images(directory: Path) -> Iterable[Path]:
    return sorted(
        p for p in directory.iterdir() if p.is_file() and p.suffix.lower() in SUPPORTED_EXTENSIONS
    )


def optimize_images(image_paths: Iterable[Path], output_directory: Path) -> None:
    output_directory.mkdir(parents=True, exist_ok=True)

    for original in image_paths:
        with Image.open(original) as img:
            img_format = img.format or "JPEG"

            if img.mode not in ("RGB", "L"):
                img = img.convert("RGB")

            img.thumbnail(MAX_DIMENSIONS, Image.LANCZOS)

            optimized_path = output_directory / original.name
            save_kwargs = {"optimize": True}

            if img_format.upper() in {"JPEG", "JPG"}:
                save_kwargs.update(
                    quality=JPEG_QUALITY,
                    progressive=True,
                )

            img.save(optimized_path, **save_kwargs)

        original_size = original.stat().st_size
        optimized_size = optimized_path.stat().st_size
        savings = original_size - optimized_size
        percent = (savings / original_size) * 100 if original_size else 0
        print(
            f"{original.name}: {original_size // 1024} KiB -> {optimized_size // 1024} KiB "
            f"({percent:.1f}% smaller)"
        )


def run_optimization() -> None:
    gallery_dir = Path(
        r"C:\Users\marco\maralbaroatan\assets and brand info\Marlaba Roatan Assets\gallery"
    )
    gallery_output = gallery_dir / "web-optimized"
    gallery_images = list(iter_images(gallery_dir))

    if gallery_images:
        print(f"Optimizing {len(gallery_images)} gallery images into {gallery_output}")
        optimize_images(gallery_images, gallery_output)
    else:
        print("No gallery images found.")

    axo_path = Path(
        r"C:\Users\marco\maralbaroatan\assets and brand info\Marlaba Roatan Assets\RENDER AXO APART  FINAL.jpg"
    )
    axo_output = axo_path.parent / "web-optimized"

    if axo_path.exists():
        print(f"Optimizing single image {axo_path.name} into {axo_output}")
        optimize_images([axo_path], axo_output)
    else:
        print(f"AXO image missing at {axo_path}")


if __name__ == "__main__":
    run_optimization()
