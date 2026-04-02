from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile


ROOT = Path(__file__).resolve().parents[2]
OUTPUT_ROOT = ROOT / "backups" / "launch"

FILES_TO_BACKUP = [
    Path("data/derived/site-config.json"),
    Path("data/derived/navigation.json"),
    Path("data/derived/homepage.json"),
    Path("data/derived/pages.json"),
    Path("data/derived/posts.json"),
    Path("data/derived/categories.json"),
    Path("data/derived/redirects.json"),
    Path("data/derived/media-manifest.json"),
    Path("data/derived/_reports/app-data-boundary.json"),
    Path("scripts/content/config/overrides.json"),
    Path("scripts/content/generate-derived-data.py"),
    Path("apps/web/next.config.ts"),
    Path("apps/web/.env.example"),
    Path("apps/web/.env.staging.example"),
    Path("apps/web/.env.production.example"),
    Path("apps/web/src/app/layout.tsx"),
    Path("apps/web/src/app/robots.ts"),
    Path("apps/web/src/app/sitemap.ts"),
    Path("apps/web/src/app/manifest.ts"),
    Path("docs/10-checklist-hoan-thanh-du-an.md"),
    Path("docs/11-baseline-thuc-thi-2-1-den-2-4.md"),
    Path("docs/12-launch-runbook.md"),
]

OPTIONAL_FILES = [
    Path("apps/web/.next/routes-manifest.json"),
    Path("apps/web/.next/build-manifest.json"),
]


def iso_now() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def main() -> None:
    timestamp = datetime.now().strftime("%Y%m%d-%H%M%S")
    OUTPUT_ROOT.mkdir(parents=True, exist_ok=True)

    files_manifest: list[dict[str, object]] = []
    manifest: dict[str, object] = {
        "createdAt": iso_now(),
        "backupName": f"launch-backup-{timestamp}",
        "files": files_manifest,
    }

    zip_path = OUTPUT_ROOT / f"launch-backup-{timestamp}.zip"
    manifest_path = OUTPUT_ROOT / f"launch-backup-{timestamp}.json"

    with ZipFile(zip_path, "w", compression=ZIP_DEFLATED) as zip_file:
        for relative_path in [*FILES_TO_BACKUP, *OPTIONAL_FILES]:
            absolute_path = ROOT / relative_path
            if not absolute_path.exists():
                continue

            zip_file.write(absolute_path, arcname=relative_path.as_posix())
            files_manifest.append(
                {
                    "path": relative_path.as_posix(),
                    "size": absolute_path.stat().st_size,
                }
            )

    _ = manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"zip": str(zip_path), "manifest": str(manifest_path), "fileCount": len(files_manifest)}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
