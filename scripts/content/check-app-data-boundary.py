from __future__ import annotations

import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path


ROOT = Path(__file__).resolve().parents[2]
APP_ROOT = ROOT / "apps" / "web"
REPORT_PATH = ROOT / "data" / "derived" / "_reports" / "app-data-boundary.json"

stdout_reconfigure = getattr(sys.stdout, "reconfigure", None)
if callable(stdout_reconfigure):
    stdout_reconfigure(encoding="utf-8")

FORBIDDEN_PATTERNS = {
    r"benhvienyhoccotruyennd\.com[\\/]": "runtime must not read raw crawl folder directly",
    r"content-items\.jsonl": "runtime must not read raw content JSONL directly",
    r"media-items\.jsonl": "runtime must not read raw media JSONL directly",
    r"api[\\/]posts\.json": "runtime must not read raw WordPress export directly",
    r"api[\\/]pages\.json": "runtime must not read raw WordPress export directly",
}

TEXT_EXTENSIONS = {".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".json", ".md", ".mdx"}


def iso_now() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def iter_text_files(root: Path):
    for path in root.rglob("*"):
        if path.is_file() and path.suffix.lower() in TEXT_EXTENSIONS:
            yield path


def main() -> int:
    if not APP_ROOT.exists():
        report = {
            "checkedAt": iso_now(),
            "status": "pass",
            "appExists": False,
            "violations": [],
            "note": "`apps/web` chưa tồn tại, nên hiện tại chưa có runtime consumer nào vi phạm nguyên tắc chỉ đọc từ data/derived.",
        }
        REPORT_PATH.parent.mkdir(parents=True, exist_ok=True)
        REPORT_PATH.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(json.dumps(report, ensure_ascii=False, indent=2))
        return 0

    violations = []
    for path in iter_text_files(APP_ROOT):
        content = path.read_text(encoding="utf-8", errors="ignore")
        for pattern, reason in FORBIDDEN_PATTERNS.items():
            if re.search(pattern, content):
                violations.append(
                    {
                        "file": str(path.relative_to(ROOT)).replace("\\", "/"),
                        "pattern": pattern,
                        "reason": reason,
                    }
                )

    report = {
        "checkedAt": iso_now(),
        "status": "pass" if not violations else "fail",
        "appExists": True,
        "violations": violations,
    }
    REPORT_PATH.parent.mkdir(parents=True, exist_ok=True)
    REPORT_PATH.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False, indent=2))
    return 0 if not violations else 1


if __name__ == "__main__":
    raise SystemExit(main())
