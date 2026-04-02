from __future__ import annotations

import json
import mimetypes
import re
import unicodedata
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path
from typing import Any
from urllib.parse import urlparse


ROOT = Path(__file__).resolve().parents[2]
RAW_ROOT = ROOT / "benhvienyhoccotruyennd.com"
DERIVED_ROOT = ROOT / "data" / "derived"
APP_ROOT = ROOT / "apps" / "web"
OVERRIDES_PATH = ROOT / "scripts" / "content" / "config" / "overrides.json"

CONTENT_JSONL = RAW_ROOT / "imports" / "content-items.jsonl"
MEDIA_JSONL = RAW_ROOT / "imports" / "media-items.jsonl"
API_POSTS = RAW_ROOT / "api" / "posts.json"
API_PAGES = RAW_ROOT / "api" / "pages.json"
API_MEDIA = RAW_ROOT / "api" / "media.json"
API_CATEGORIES = RAW_ROOT / "api" / "categories.json"
ASSET_DOWNLOADS = RAW_ROOT / "manifests" / "asset-downloads.json"


PAGE_ROUTE_OVERRIDES = {
    "mega-shop": "/",
    "blog": "/tin-tuc",
    "lien-he": "/lien-he",
    "loi-gioi-thieu": "/gioi-thieu/loi-gioi-thieu",
    "lich-su-hinh-thanh-va-phat-trien": "/gioi-thieu/lich-su-hinh-thanh-va-phat-trien",
    "nhung-phan-thuong-cao-quy": "/gioi-thieu/nhung-phan-thuong-cao-quy",
    "co-cau-to-chuc-cua-benh-vien": "/gioi-thieu/co-cau-to-chuc",
}

DEMO_PAGE_SLUGS = {"mega-shop", "blog"}
LEGACY_BASE_URL = "https://benhvienyhoccotruyennd.com"
LEGACY_HOSTS = {"benhvienyhoccotruyennd.com", "www.benhvienyhoccotruyennd.com", "01.wnet.vn"}
DEPARTMENT_LINK_MAP = {
    "ban giam doc duong nhiem": "/chuyen-khoa/ban-giam-doc",
    "phong tai chinh ke toan": "/chuyen-khoa/phong-tai-chinh-ke-toan",
    "phong ke hoach tong hop": "/chuyen-khoa/phong-ke-hoach-tong-hop",
    "phong dieu duong": "/chuyen-khoa/phong-dieu-duong",
    "phong hanh chinh to chuc": "/chuyen-khoa/phong-hanh-chinh-to-chuc",
    "khoa noi": "/chuyen-khoa/khoa-noi",
    "khoa ngoai": "/chuyen-khoa/khoa-ngoai",
    "khoa nhi than": "/chuyen-khoa/khoa-nhi-than",
    "khoa cham cuu": "/chuyen-khoa/khoa-cham-cuu",
    "khoa phu": "/chuyen-khoa/khoa-phu",
    "khoa phuc hoi chuc nang": "/chuyen-khoa/khoa-phuc-hoi-chuc-nang",
}

CONTENT_TYPE_ROUTES = {
    "Post": "/tin-tuc",
    "Notice": "/thong-bao",
    "ProcurementNotice": "/dau-thau-mua-sam",
    "PublicDisclosure": "/cong-khai",
    "DrugSafetyPost": "/thong-tin-thuoc",
    "ActivityPost": "/hoat-dong-doan-the",
    "Gallery": "/thu-vien-anh",
    "Page": "/gioi-thieu",
}

PLANNED_DEPARTMENTS = [
    {
        "title": "Ban giám đốc",
        "slug": "ban-giam-doc",
        "route": "/chuyen-khoa/ban-giam-doc",
        "group": "leadership",
    },
    {
        "title": "Phòng Tài chính – Kế toán",
        "slug": "phong-tai-chinh-ke-toan",
        "route": "/chuyen-khoa/phong-tai-chinh-ke-toan",
        "group": "functional-department",
    },
    {
        "title": "Phòng Kế hoạch Tổng hợp",
        "slug": "phong-ke-hoach-tong-hop",
        "route": "/chuyen-khoa/phong-ke-hoach-tong-hop",
        "group": "functional-department",
    },
    {
        "title": "Phòng Điều dưỡng",
        "slug": "phong-dieu-duong",
        "route": "/chuyen-khoa/phong-dieu-duong",
        "group": "functional-department",
    },
    {
        "title": "Phòng Hành chính – Tổ chức",
        "slug": "phong-hanh-chinh-to-chuc",
        "route": "/chuyen-khoa/phong-hanh-chinh-to-chuc",
        "group": "functional-department",
    },
    {
        "title": "Khoa Nội",
        "slug": "khoa-noi",
        "route": "/chuyen-khoa/khoa-noi",
        "group": "clinical-department",
    },
    {
        "title": "Khoa Ngoại",
        "slug": "khoa-ngoai",
        "route": "/chuyen-khoa/khoa-ngoai",
        "group": "clinical-department",
    },
    {
        "title": "Khoa Nhi – Thận",
        "slug": "khoa-nhi-than",
        "route": "/chuyen-khoa/khoa-nhi-than",
        "group": "clinical-department",
    },
    {
        "title": "Khoa Châm cứu",
        "slug": "khoa-cham-cuu",
        "route": "/chuyen-khoa/khoa-cham-cuu",
        "group": "clinical-department",
    },
    {
        "title": "Khoa Phụ",
        "slug": "khoa-phu",
        "route": "/chuyen-khoa/khoa-phu",
        "group": "clinical-department",
    },
    {
        "title": "Khoa Phục hồi chức năng",
        "slug": "khoa-phuc-hoi-chuc-nang",
        "route": "/chuyen-khoa/khoa-phuc-hoi-chuc-nang",
        "group": "clinical-department",
    },
]

VISUAL_GUIDELINES = {
    "$schema": "./schemas/visual-guidelines.schema.json",
    "schemaVersion": 1,
    "brandDirection": {
        "tone": [
            "chuẩn bệnh viện",
            "tin cậy",
            "mang chiều sâu văn hóa",
            "Đông y Việt Nam",
            "hiện đại nhưng không lạnh",
            "trang trọng nhưng không hành chính khô cứng",
        ],
        "mustAvoid": [
            "ảnh stock doctor quốc tế",
            "testimonial giả",
            "icon generic clinic không khớp nội dung",
            "CTA Book Appointment nếu chưa có flow thật",
            "card bo góc mềm + shadow dày kiểu template demo",
        ],
    },
    "palette": {
        "primary": "#123C36",
        "secondaryBackground": "#F7F1E8",
        "accentCopper": "#B7793E",
        "accentWarm": "#C65D3A",
        "lotusMuted": "#D9A7A0",
        "textPrimary": "#1B1B1B",
        "borderMuted": "#DCCFBE",
        "surfaceWhite": "#FFFFFF",
    },
    "typography": {
        "body": {
            "family": "Be Vietnam Pro",
            "fallback": ["Figtree", "Arial", "sans-serif"],
            "usage": "body, UI, navigation, card content",
        },
        "display": {
            "family": "Cormorant Garamond",
            "fallback": ["Times New Roman", "serif"],
            "usage": "hero title, section accent title, heritage emphasis only",
        },
        "transitionBaseline": {
            "family": "Figtree",
            "usage": "acceptable implementation fallback before final font delivery",
        },
    },
    "cardSystem": {
        "homepage": {
            "style": "flat-card",
            "borderRadius": 0,
            "shadow": "none",
            "notes": "hero/about image crops are exempt from card radius rule",
        }
    },
    "imageRules": {
        "hero": {"crop": "pill", "shadow": "none-or-very-light"},
        "about": {"crop": "pill-and-soft-large", "shadow": "none-or-very-light"},
        "newsCard": {"crop": "square-or-straight-edge", "shadow": "none"},
        "contact": {"crop": "soft-large-or-cover", "shadow": "none"},
    },
    "iconSystem": {
        "style": "line-or-light-duotone",
        "stroke": "consistent-medium",
        "sets": [
            "kim cham",
            "xoa bop bam huyet",
            "duoc lieu",
            "sac thuoc",
            "kham benh",
            "dieu tri",
            "phuc hoi chuc nang",
            "noi tru",
            "ngoai tru",
            "thong tin thuoc",
            "cong khai tai chinh",
            "thu vien anh",
            "hotline",
            "lien he",
        ],
        "motifVocabulary": [
            "kim cham",
            "la thao duoc",
            "bat thuoc",
            "hoa sen toi gian",
            "am duong net manh",
            "ban tay bam huyet",
        ],
    },
    "motifSystem": {
        "required": [
            "trong-dong-full",
            "trong-dong-quarter",
            "trong-dong-ring-thin",
            "lotus-petal-curve",
            "lotus-line-art",
            "lotus-soft-watermark",
            "am-duong-minimal",
            "am-duong-ring",
            "herb-line-pattern",
            "serpentine-medical-seal",
        ],
        "usage": {
            "hero": ["trong-dong-quarter", "lotus-line-art"],
            "about": ["trong-dong-ring-thin", "lotus-soft-watermark"],
            "process": ["am-duong-minimal", "am-duong-ring"],
            "faq": ["lotus-soft-watermark", "herb-line-pattern"],
            "contact": ["lotus-line-art", "serpentine-medical-seal"],
        },
    },
}


def load_json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def load_jsonl(path: Path) -> list[dict[str, Any]]:
    return [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines() if line.strip()]


def load_overrides() -> dict[str, Any]:
    if not OVERRIDES_PATH.exists():
        return {
            "contentTypeOverrides": {},
            "pageRouteOverrides": {},
        }
    return load_json(OVERRIDES_PATH)


def load_asset_downloads() -> list[dict[str, Any]]:
    if not ASSET_DOWNLOADS.exists():
        return []
    return load_json(ASSET_DOWNLOADS)


def iso_now() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def to_local_asset_path(url: str) -> str | None:
    parsed = urlparse(url)
    if not parsed.path:
        return None
    rel = parsed.path.lstrip("/")
    return str(Path("benhvienyhoccotruyennd.com") / "assets" / rel).replace("\\", "/")


def to_local_asset_path_from_download_entry(asset: dict[str, Any], url: str) -> str | None:
    local_path = asset.get("local_path")
    if isinstance(local_path, str) and local_path:
        parts = Path(local_path).parts
        lowered = [part.lower() for part in parts]
        if "assets" in lowered:
            index = lowered.index("assets")
            suffix = parts[index + 1 :]
            if suffix:
                return str(Path("benhvienyhoccotruyennd.com") / "assets" / Path(*suffix)).replace("\\", "/")
    return to_local_asset_path(url)


def legacy_path(url: str) -> str:
    parsed = urlparse(url)
    path = parsed.path or "/"
    return path if path.startswith("/") else f"/{path}"


def normalize_route_path(value: str) -> str:
    parsed = urlparse(value)
    path = parsed.path or "/"
    if not path.startswith("/"):
        path = f"/{path}"
    if len(path) > 1 and path.endswith("/"):
        path = path.rstrip("/")
    return path or "/"


def extract_links(html: str) -> list[str]:
    return re.findall(r'href="([^"]+)"', html or "")


def extract_anchor_links(html: str) -> list[dict[str, str]]:
    links: list[dict[str, str]] = []
    for match in re.finditer(r"<a\b([^>]*)>([\s\S]*?)<\/a>", html or "", flags=re.IGNORECASE):
        href_match = re.search(r'href="([^"]+)"', match.group(1), flags=re.IGNORECASE)
        if not href_match:
            continue
        links.append(
            {
                "href": href_match.group(1),
                "label": normalize_text(strip_html_tags(match.group(2))),
            }
        )
    return links


def resolve_featured_media(item: dict[str, Any], media_by_id: dict[int, dict[str, Any]]) -> dict[str, Any] | None:
    featured_media_id = item.get("featured_media")
    if not isinstance(featured_media_id, int) or featured_media_id <= 0:
        return None
    return media_by_id.get(featured_media_id)


def strip_html_tags(value: str) -> str:
    return re.sub(r"<[^>]+>", " ", value or "")


def normalize_text(value: str) -> str:
    return re.sub(r"\s+", " ", value or "").strip()


def normalize_lookup_key(value: str) -> str:
    stripped = "".join(
        ch
        for ch in unicodedata.normalize("NFD", value.lower())
        if unicodedata.category(ch) != "Mn"
    )
    return re.sub(r"[^a-z0-9]+", " ", stripped).strip()


def normalize_legacy_url(url: str) -> str:
    return (
        url.replace("http://01.wnet.vn", LEGACY_BASE_URL)
        .replace("https://01.wnet.vn", LEGACY_BASE_URL)
        .replace("http://benhvienyhoccotruyennd.com", LEGACY_BASE_URL)
    )


def is_upload_url(url: str) -> bool:
    return "/wp-content/uploads/" in url.lower()


def has_unsafe_scheme(url: str) -> bool:
    return bool(re.match(r"^(?:javascript|data|vbscript):", url.strip(), flags=re.IGNORECASE))


def is_disposable_share_url(url: str) -> bool:
    return bool(
        re.search(
            r"^whatsapp://|enteryour@addresshere\.com|facebook\.com/sharer\.php|twitter\.com/share|pinterest\.com/pin/create/button|plus\.google\.com/share|linkedin\.com/shareArticle",
            url,
            flags=re.IGNORECASE,
        )
    )


def guess_mime_type_from_url(url: str) -> str:
    mime_type, _ = mimetypes.guess_type(urlparse(url).path)
    return mime_type or "application/octet-stream"


def guess_media_type_from_mime(mime_type: str) -> str:
    if mime_type.startswith("image/"):
        return "image"
    if mime_type.startswith("video/"):
        return "video"
    if mime_type.startswith("audio/"):
        return "audio"
    return "file"


def title_from_url(url: str) -> str:
    return Path(urlparse(url).path).stem.replace("-", " ").replace("_", " ").strip() or "Tep dinh kem"


def is_public_disclosure(title: str) -> bool:
    t = title.lower()
    return any(keyword in t for keyword in ["công khai", "dự toán", "quyết toán", "ngân sách", "niêm yết"])


def is_procurement(title: str) -> bool:
    t = title.lower()
    procurement_keywords = [
        "chào giá",
        "bao giá",
        "báo giá",
        "mời thầu",
        "đấu thầu",
        "chỉ định thầu",
        "thu mời",
        "thư mời",
        "gói thầu",
        "thẩm định giá",
        "cung cấp",
        "sửa chữa",
        "lắp đặt",
        "cho thuê",
        "bán tài sản",
        "phế liệu",
        "thay mới",
    ]
    if any(keyword in t for keyword in procurement_keywords):
        return True
    return t.startswith("mua") or " mua " in t


def is_notice(title: str) -> bool:
    t = title.lower()
    return any(keyword in t for keyword in ["thông báo", "v/v", "quyết định", "kế hoạch", "danh mục giá"])


def classify_content(item: dict[str, Any], overrides: dict[str, Any]) -> str:
    content_type_overrides = overrides.get("contentTypeOverrides", {})
    if item["slug"] in content_type_overrides:
        return content_type_overrides[item["slug"]]

    title = item["title"]
    categories = item.get("categories", [])
    legacy_type = item.get("type")

    if "Giới thiệu" in categories or "Cơ cấu - Tổ chức" in categories or legacy_type == "page":
        return "Page"
    if "Thông tin thuốc" in categories or any(keyword in title.lower() for keyword in ["thu hồi thuốc", "cảnh báo thuốc", "bản tin thông tin thuốc"]):
        return "DrugSafetyPost"
    if "Hình ảnh" in categories:
        return "Gallery"
    if "Hoạt động" in categories:
        return "ActivityPost"
    if is_public_disclosure(title):
        return "PublicDisclosure"
    if is_procurement(title):
        return "ProcurementNotice"
    if is_notice(title):
        return "Notice"
    return "Post"


def media_asset_kind(mime_type: str) -> str:
    if mime_type.startswith("image/"):
        return "image"
    if mime_type == "application/pdf":
        return "pdf"
    if mime_type in {
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "application/vnd.ms-excel",
    }:
        return "spreadsheet"
    if mime_type in {
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    }:
        return "document"
    if mime_type.startswith("video/"):
        return "video"
    if mime_type.startswith("audio/"):
        return "audio"
    return "file"


def build_navigation() -> dict[str, Any]:
    return {
        "$schema": "./schemas/navigation.schema.json",
        "schemaVersion": 1,
        "generatedAt": iso_now(),
        "items": [
            {"label": "Trang chủ", "href": "/", "kind": "primary"},
            {
                "label": "Giới thiệu",
                "href": "/gioi-thieu",
                "kind": "primary",
                "children": [
                    {"label": "Lời giới thiệu", "href": "/gioi-thieu/loi-gioi-thieu"},
                    {"label": "Lịch sử hình thành và phát triển", "href": "/gioi-thieu/lich-su-hinh-thanh-va-phat-trien"},
                    {"label": "Những phần thưởng cao quý", "href": "/gioi-thieu/nhung-phan-thuong-cao-quy"},
                    {"label": "Cơ cấu tổ chức", "href": "/gioi-thieu/co-cau-to-chuc"},
                ],
            },
            {
                "label": "Chuyên khoa & Phòng ban",
                "href": "/chuyen-khoa",
                "kind": "primary",
                "children": [
                    {"label": "Ban giám đốc", "href": "/chuyen-khoa/ban-giam-doc"},
                    {"label": "Các phòng chức năng", "href": "/chuyen-khoa#phong-ban"},
                    {"label": "Các khoa lâm sàng", "href": "/chuyen-khoa#khoa-lam-sang"},
                    {"label": "Các khoa cận lâm sàng", "href": "/chuyen-khoa#khoa-can-lam-sang"},
                ],
            },
            {
                "label": "Tin tức & Thông báo",
                "href": "/tin-tuc",
                "kind": "primary",
                "children": [
                    {"label": "Tin bệnh viện", "href": "/tin-tuc"},
                    {"label": "Thông báo chung", "href": "/thong-bao"},
                    {"label": "Đấu thầu / chào giá / mua sắm", "href": "/dau-thau-mua-sam"},
                    {"label": "Công khai tài chính", "href": "/cong-khai"},
                    {"label": "Hoạt động đoàn thể", "href": "/hoat-dong-doan-the"},
                ],
            },
            {
                "label": "Thông tin thuốc",
                "href": "/thong-tin-thuoc",
                "kind": "primary",
                "children": [
                    {"label": "Cảnh báo thuốc", "href": "/thong-tin-thuoc#canh-bao-thuoc"},
                    {"label": "Thu hồi thuốc", "href": "/thong-tin-thuoc#thu-hoi-thuoc"},
                    {"label": "Bản tin thông tin thuốc", "href": "/thong-tin-thuoc#ban-tin"},
                ],
            },
            {
                "label": "Thư viện ảnh",
                "href": "/thu-vien-anh",
                "kind": "primary",
                "children": [
                    {"label": "Sự kiện nổi bật", "href": "/thu-vien-anh#su-kien"},
                    {"label": "Hoạt động chuyên môn", "href": "/thu-vien-anh#chuyen-mon"},
                    {"label": "Kỷ niệm và đoàn thể", "href": "/thu-vien-anh#doan-the"},
                ],
            },
            {"label": "Liên hệ", "href": "/lien-he", "kind": "primary"},
        ],
    }


def build_homepage() -> dict[str, Any]:
    return {
        "$schema": "./schemas/homepage.schema.json",
        "schemaVersion": 1,
        "generatedAt": iso_now(),
        "sections": [
            {
                "id": "hero",
                "title": "Bệnh viện Y học Cổ truyền Nam Định",
                "purpose": "Giới thiệu nhanh bệnh viện, định vị chuyên môn và CTA chính ở đầu trang",
                "deliveryMode": "curated",
                "primaryActions": [
                    {"label": "Xem chuyên khoa", "href": "/chuyen-khoa"},
                    {"label": "Liên hệ", "href": "/lien-he"},
                ],
                "visual": {"motifs": ["trong-dong-quarter", "lotus-line-art"], "imageSlots": ["hero-primary", "hero-secondary"]},
                "dataSources": ["site-config", "pages:loi-gioi-thieu", "pages:lich-su-hinh-thanh-va-phat-trien"],
            },
            {
                "id": "quick-links",
                "title": "Tiện ích nhanh",
                "purpose": "Điều hướng đến nhóm nội dung và lối vào quan trọng nhất cho người dùng",
                "deliveryMode": "feed",
                "dataSources": ["navigation"],
                "targets": [
                    "/chuyen-khoa",
                    "/tin-tuc",
                    "/thong-tin-thuoc",
                    "/cong-khai",
                    "/thu-vien-anh",
                    "/lien-he",
                ],
            },
            {
                "id": "about",
                "title": "Giới thiệu ngắn + lịch sử",
                "purpose": "Kể câu chuyện bệnh viện, vai trò, lịch sử hình thành và bản sắc Y học cổ truyền",
                "deliveryMode": "hybrid",
                "dataSources": [
                    "pages:loi-gioi-thieu",
                    "pages:lich-su-hinh-thanh-va-phat-trien",
                ],
                "visual": {"motifs": ["trong-dong-ring-thin", "lotus-soft-watermark"], "imageSlots": ["about-collage"]},
            },
            {
                "id": "milestones-awards",
                "title": "Mốc son - phần thưởng cao quý",
                "purpose": "Tạo lớp tin cậy thương hiệu bằng timeline ngắn, cột mốc phát triển và phần thưởng tiêu biểu",
                "deliveryMode": "hybrid",
                "dataSources": [
                    "pages:nhung-phan-thuong-cao-quy",
                    "pages:lich-su-hinh-thanh-va-phat-trien",
                    "posts:ActivityPost",
                ],
                "visual": {"motifs": ["trong-dong-ring-thin", "trong-dong-quarter"], "imageSlots": ["milestones-highlight"]},
            },
            {
                "id": "treatment-methods",
                "title": "Phương pháp điều trị YHCT nổi bật",
                "purpose": "Giới thiệu các phương pháp điều trị chủ lực như châm cứu, bấm huyệt, phục hồi chức năng và điều trị kết hợp",
                "deliveryMode": "curated",
                "dataSources": ["manual-copy-required", "pages:loi-gioi-thieu", "posts:ActivityPost", "asset-shortlists"],
                "visual": {"motifs": ["lotus-line-art", "herb-line-pattern"], "imageSlots": ["treatment-methods-grid"]},
            },
            {
                "id": "departments",
                "title": "Chuyên khoa & Phòng ban",
                "purpose": "Liệt kê landing page thật cho phòng ban, khoa lâm sàng và đơn vị chuyên môn",
                "deliveryMode": "feed",
                "dataSources": ["pages:planned-departments"],
            },
            {
                "id": "cta-band",
                "title": "Đăng ký khám / liên hệ nhanh",
                "purpose": "Tạo nhịp CTA mạnh giữa trang để dẫn người dùng sang liên hệ hoặc lối vào phù hợp",
                "deliveryMode": "curated",
                "dataSources": ["manual-copy-required", "site-config"],
                "primaryActions": [
                    {"label": "Liên hệ ngay", "href": "/lien-he"},
                    {"label": "Xem chuyên khoa", "href": "/chuyen-khoa"},
                ],
                "visual": {"motifs": ["trong-dong-quarter", "serpentine-medical-seal"]},
            },
            {
                "id": "process",
                "title": "Quy trình khám chữa bệnh",
                "purpose": "Giải thích hành trình người bệnh bằng step block rõ ràng và dễ hiểu",
                "deliveryMode": "curated",
                "dataSources": ["manual-copy-required"],
                "visual": {"motifs": ["am-duong-minimal", "am-duong-ring"]},
            },
            {
                "id": "patient-guide",
                "title": "Hướng dẫn người bệnh / danh mục giá",
                "purpose": "Đưa người bệnh đến các thông tin thiết yếu như hướng dẫn khám, danh mục giá và chỉ dẫn sử dụng dịch vụ",
                "deliveryMode": "curated",
                "dataSources": ["manual-copy-required", "posts:Notice", "posts:Post"],
                "visual": {"motifs": ["lotus-soft-watermark", "herb-line-pattern"]},
                "targets": ["/lien-he", "/chuyen-khoa", "/tin-tuc", "/thong-tin-thuoc"],
            },
            {
                "id": "drug-safety",
                "title": "Thông tin thuốc / cảnh báo thuốc",
                "purpose": "Hiển thị các bài cảnh báo thuốc, thu hồi thuốc và bản tin thông tin thuốc mới nhất",
                "deliveryMode": "feed",
                "dataSources": ["posts:DrugSafetyPost"],
                "feeds": ["DrugSafetyPost"],
            },
            {
                "id": "gallery",
                "title": "Thư viện ảnh hoạt động",
                "purpose": "Hiển thị hình ảnh thật của bệnh viện và hoạt động nổi bật dưới dạng preview gallery",
                "deliveryMode": "feed",
                "dataSources": ["posts:Gallery", "media-manifest"],
                "feeds": ["Gallery"],
            },
            {
                "id": "news-hub",
                "title": "Tin tức & thông báo nổi bật",
                "purpose": "Hiển thị block tin chính theo đúng nhóm nội dung mới để giữ nhịp cập nhật cho homepage",
                "deliveryMode": "feed",
                "dataSources": ["posts"],
                "feeds": ["Post", "Notice", "ProcurementNotice", "PublicDisclosure"],
            },
            {
                "id": "faq",
                "title": "Giải đáp nhanh",
                "purpose": "Trả lời các câu hỏi phổ biến của người bệnh bằng FAQ ngắn, rõ và dễ thao tác",
                "deliveryMode": "curated",
                "dataSources": ["manual-copy-required"],
                "visual": {"motifs": ["lotus-soft-watermark", "herb-line-pattern"]},
            },
            {
                "id": "contact",
                "title": "Liên hệ - bản đồ - hỗ trợ",
                "purpose": "Hiển thị thông tin liên hệ, bản đồ, giờ làm việc và điểm hỗ trợ cuối trang",
                "deliveryMode": "hybrid",
                "dataSources": ["pages:lien-he", "site-config"],
                "visual": {"motifs": ["lotus-line-art", "serpentine-medical-seal"], "imageSlots": ["contact-background"]},
            },
        ],
    }


def build_media_manifest(
    media_items: list[dict[str, Any]],
    api_media: list[dict[str, Any]],
    asset_downloads: list[dict[str, Any]],
) -> tuple[dict[str, Any], dict[int, dict[str, Any]]]:
    api_media_by_id = {item["id"]: item for item in api_media}
    items: list[dict[str, Any]] = []
    existing_urls: set[str] = set()
    for media in media_items:
        api_record = api_media_by_id.get(media["id"], {})
        details = api_record.get("media_details", {}) if isinstance(api_record, dict) else {}
        source_url = normalize_legacy_url(media["url"])
        items.append(
            {
                "id": media["id"],
                "slug": api_record.get("slug"),
                "title": media.get("title") or api_record.get("title", {}).get("rendered"),
                "sourceUrl": source_url,
                "legacyAttachmentUrl": api_record.get("link"),
                "localRelativePath": to_local_asset_path(source_url),
                "mediaType": media["media_type"],
                "mimeType": media["mime_type"],
                "assetKind": media_asset_kind(media["mime_type"]),
                "postParent": media.get("post_parent"),
                "altText": media.get("alt_text") or api_record.get("alt_text"),
                "filesize": media.get("filesize"),
                "width": details.get("width"),
                "height": details.get("height"),
            }
        )
        existing_urls.add(source_url)

    next_synthetic_id = -1
    for asset in asset_downloads:
        source_url = normalize_legacy_url(asset.get("url", ""))
        if not source_url or not is_upload_url(source_url) or source_url in existing_urls:
            continue
        mime_type = guess_mime_type_from_url(source_url)
        items.append(
            {
                "id": next_synthetic_id,
                "slug": None,
                "title": title_from_url(source_url),
                "sourceUrl": source_url,
                "legacyAttachmentUrl": None,
                "localRelativePath": to_local_asset_path_from_download_entry(asset, source_url),
                "mediaType": guess_media_type_from_mime(mime_type),
                "mimeType": mime_type,
                "assetKind": media_asset_kind(mime_type),
                "postParent": None,
                "altText": None,
                "filesize": asset.get("size"),
                "width": None,
                "height": None,
            }
        )
        existing_urls.add(source_url)
        next_synthetic_id -= 1
    manifest = {
        "$schema": "./schemas/media-manifest.schema.json",
        "schemaVersion": 1,
        "generatedAt": iso_now(),
        "counts": {
            "items": len(items),
            "byAssetKind": dict(Counter(item["assetKind"] for item in items)),
            "byMediaType": dict(Counter(item["mediaType"] for item in items)),
        },
        "items": items,
    }
    return manifest, {item["id"]: item for item in items}


def build_posts(
    content_items: list[dict[str, Any]],
    api_posts: list[dict[str, Any]],
    media_by_id: dict[int, dict[str, Any]],
    overrides: dict[str, Any],
) -> tuple[dict[str, Any], dict[str, int]]:
    api_posts_by_id = {item["id"]: item for item in api_posts}
    posts: list[dict[str, Any]] = []
    for item in content_items:
        content_type = classify_content(item, overrides)
        if content_type == "Page":
            continue
        api_record = api_posts_by_id.get(item["id"], {})
        content_html = api_record.get("content", {}).get("rendered", "")
        excerpt_html = api_record.get("excerpt", {}).get("rendered", "")
        route = f"{CONTENT_TYPE_ROUTES[content_type]}/{item['slug']}"
        featured_media = resolve_featured_media(item, media_by_id)
        posts.append(
            {
                "id": item["id"],
                "legacyType": item["type"],
                "contentType": content_type,
                "legacyUrl": item["url"],
                "legacyPath": legacy_path(item["url"]),
                "route": route,
                "slug": item["slug"],
                "title": item["title"],
                "date": item["date"],
                "modified": item["modified"],
                "categories": item.get("categories", []),
                "tags": item.get("tags", []),
                "excerptText": item.get("excerpt_text"),
                "contentText": item.get("content_text"),
                "excerptHtml": excerpt_html,
                "contentHtml": content_html,
                "attachmentUrls": extract_links(content_html),
                "featuredMediaId": item.get("featured_media"),
                "featuredMedia": featured_media,
            }
        )
    counts = dict(Counter(post["contentType"] for post in posts))
    return (
        {
            "$schema": "./schemas/posts.schema.json",
            "schemaVersion": 1,
            "generatedAt": iso_now(),
            "contentTypeRoutes": CONTENT_TYPE_ROUTES,
            "counts": counts,
            "items": posts,
        },
        counts,
    )


def build_pages(
    content_items: list[dict[str, Any]],
    api_pages: list[dict[str, Any]],
    api_posts: list[dict[str, Any]],
    media_by_id: dict[int, dict[str, Any]],
    overrides: dict[str, Any],
) -> dict[str, Any]:
    api_pages_by_id = {item["id"]: item for item in api_pages}
    api_posts_by_id = {item["id"]: item for item in api_posts}
    page_route_overrides = {**PAGE_ROUTE_OVERRIDES, **overrides.get("pageRouteOverrides", {})}

    legacy_pages: list[dict[str, Any]] = []
    for item in content_items:
        if classify_content(item, overrides) != "Page":
            continue
        api_record = api_pages_by_id.get(item["id"]) or api_posts_by_id.get(item["id"], {})
        content_html = api_record.get("content", {}).get("rendered", "") if api_record else ""
        legacy_pages.append(
            {
                "id": item["id"],
                "title": item["title"],
                "slug": item["slug"],
                "route": page_route_overrides.get(item["slug"], f"/gioi-thieu/{item['slug']}"),
                "legacyUrl": item["url"],
                "legacyPath": legacy_path(item["url"]),
                "pageKind": "legacy-page" if item["type"] == "page" else "legacy-post-promoted-to-page",
                "status": "legacy-demo-ignore" if item["slug"] in DEMO_PAGE_SLUGS else "ready-from-raw",
                "categories": item.get("categories", []),
                "excerptText": item.get("excerpt_text"),
                "contentText": item.get("content_text"),
                "contentHtml": content_html,
                "featuredMediaId": item.get("featured_media"),
                "featuredMedia": resolve_featured_media(item, media_by_id),
            }
        )

    planned_pages = []
    for page in PLANNED_DEPARTMENTS:
        planned_pages.append(
            {
                **page,
                "pageKind": "planned-department-landing",
                "status": "planned-shell-required",
                "minimumContent": [
                    "tên đơn vị",
                    "chức năng nhiệm vụ",
                    "nhân sự phụ trách",
                    "thông tin liên hệ nội bộ nếu có",
                    "ảnh minh họa thật từ thư viện ảnh",
                ],
            }
        )

    return {
        "$schema": "./schemas/pages.schema.json",
        "schemaVersion": 1,
        "generatedAt": iso_now(),
        "legacyPages": legacy_pages,
        "plannedDepartmentPages": planned_pages,
    }


def build_categories(api_categories: list[dict[str, Any]], post_counts: dict[str, int]) -> dict[str, Any]:
    legacy_mapping = {
        "Giới thiệu": "Page",
        "Cơ cấu - Tổ chức": "Page",
        "Hình ảnh": "Gallery",
        "Hoạt động": "ActivityPost",
        "Thông tin thuốc": "DrugSafetyPost",
        "Tin tức": "mixed",
    }
    route_map = {
        "Giới thiệu": "/gioi-thieu",
        "Cơ cấu - Tổ chức": "/gioi-thieu/co-cau-to-chuc",
        "Hình ảnh": "/thu-vien-anh",
        "Hoạt động": "/hoat-dong-doan-the",
        "Thông tin thuốc": "/thong-tin-thuoc",
        "Tin tức": "/tin-tuc",
    }
    legacy_categories = []
    for category in api_categories:
        name = category["name"]
        legacy_categories.append(
            {
                "id": category["id"],
                "name": name,
                "slug": category["slug"],
                "count": category["count"],
                "legacyLink": category["link"],
                "mappedPrimaryType": legacy_mapping.get(name, "mixed"),
                "mappedPrimaryRoute": route_map.get(name),
            }
        )
    return {
        "$schema": "./schemas/categories.schema.json",
        "schemaVersion": 1,
        "generatedAt": iso_now(),
        "legacyCategories": legacy_categories,
        "contentTypeCounts": post_counts,
        "contentTypeRoutes": CONTENT_TYPE_ROUTES,
    }


def build_redirects(
    pages_data: dict[str, Any],
    posts_data: dict[str, Any],
    api_categories: list[dict[str, Any]],
) -> dict[str, Any]:
    redirects: list[dict[str, Any]] = []

    for page in pages_data["legacyPages"]:
        if page["legacyPath"] != page["route"]:
            redirects.append(
                {
                    "from": page["legacyPath"],
                    "to": page["route"],
                    "statusCode": 301,
                    "reason": "legacy-page-route-normalization",
                }
            )

    for post in posts_data["items"]:
        redirects.append(
            {
                "from": post["legacyPath"],
                "to": post["route"],
                "statusCode": 301,
                "reason": f"legacy-{post['contentType']}-route-normalization",
            }
        )

    category_route_map = {
        "gioi-thieu": "/gioi-thieu",
        "co-cau-to-chuc": "/gioi-thieu/co-cau-to-chuc",
        "hinh-anh": "/thu-vien-anh",
        "hoat-dong": "/hoat-dong-doan-the",
        "thong-tin-thuoc": "/thong-tin-thuoc",
        "tin-tuc": "/tin-tuc",
    }
    for category in api_categories:
        target = category_route_map.get(category["slug"])
        if target:
            redirects.append(
                {
                    "from": legacy_path(category["link"]),
                    "to": target,
                    "statusCode": 301,
                    "reason": "legacy-category-route-normalization",
                }
            )

    redirects.extend(
        [
            {
                "from": "/blog/",
                "to": "/tin-tuc",
                "statusCode": 301,
                "reason": "legacy-blog-route-normalization",
            },
            {
                "from": "/blog",
                "to": "/tin-tuc",
                "statusCode": 301,
                "reason": "legacy-blog-route-normalization",
            },
        ]
    )

    deduped: dict[tuple[str, str], dict[str, Any]] = {}
    for redirect in redirects:
        deduped[(redirect["from"], redirect["to"])] = redirect

    ordered = sorted(deduped.values(), key=lambda item: (item["from"], item["to"]))
    return {
        "$schema": "./schemas/redirects.schema.json",
        "schemaVersion": 1,
        "generatedAt": iso_now(),
        "count": len(ordered),
        "items": ordered,
    }


def build_site_config(post_counts: dict[str, int]) -> dict[str, Any]:
    return {
        "$schema": "./schemas/site-config.schema.json",
        "schemaVersion": 1,
        "generatedAt": iso_now(),
        "site": {
            "name": "Bệnh viện Y học Cổ truyền Nam Định",
            "baseUrl": "https://benhvienyhoccotruyennd.com",
            "language": "vi-VN",
            "timezone": "Asia/Ho_Chi_Minh",
            "organizationType": "MedicalOrganization",
            "medicalSpecialty": "Y học cổ truyền",
        },
        "repoRoles": {
            "docs": "authoritative product decision layer",
            "template": "Medipro reference only",
            "rawSource": "benhvienyhoccotruyennd.com",
            "futureApp": "apps/web",
            "applicationContentLayer": "data/derived",
        },
        "docsAuthority": {
            "officialDocs": [f"docs/{index:02d}-*" for index in range(1, 10)],
            "checklist": "docs/10-checklist-hoan-thanh-du-an.md",
            "implementationBaseline": "docs/11-baseline-thuc-thi-2-1-den-2-4.md",
            "homepageOutline": "docs/11-mo-rong-outline-section-homepage.md",
        },
        "renderingPolicy": {
            "runtimeReadsRawCrawl": False,
            "runtimeReadsDerivedData": True,
            "appScaffolded": APP_ROOT.exists(),
        },
        "homepageRule": {
            "cardStyle": "flat-card",
            "cardRadius": 0,
            "cardShadow": "none",
            "heroAboutImageCrop": "pill-allowed",
        },
        "contentTypeRoutes": CONTENT_TYPE_ROUTES,
        "contentTypeCounts": post_counts,
    }


def build_asset_shortlists(
    content_items: list[dict[str, Any]],
    media_by_id: dict[int, dict[str, Any]],
) -> dict[str, Any]:
    by_slug = {item["slug"]: item for item in content_items}

    def candidate(slug: str, rationale: str) -> dict[str, Any]:
        item = by_slug[slug]
        media = resolve_featured_media(item, media_by_id)
        return {
            "slug": slug,
            "title": item["title"],
            "legacyUrl": item["url"],
            "featuredMediaId": item.get("featured_media"),
            "featuredMedia": media,
            "rationale": rationale,
            "reviewStatus": "semantic-shortlist-pending-crop-review",
        }

    return {
        "$schema": "./schemas/asset-shortlists.schema.json",
        "schemaVersion": 1,
        "generatedAt": iso_now(),
        "selectionCriteria": [
            "ưu tiên ảnh thật của bệnh viện",
            "ưu tiên ảnh có ngữ cảnh chuyên môn hoặc hoạt động thật",
            "ưu tiên ảnh gắn với bản sắc bệnh viện YHCT Nam Định",
            "ảnh vẫn cần crop review ở giai đoạn dựng UI thật",
        ],
        "sections": {
            "hero": [
                candidate("loi-gioi-thieu", "Ảnh gốc gắn với trang giới thiệu tổng quan, phù hợp cho nhận diện bệnh viện ở hero."),
                candidate("%f0%9f%8c%bf-benh-vien-y-hoc-co-truyen-don-tiep-doan-truong-dai-hoc-baylor-hoa-ky-%e2%9c%a8", "Ảnh hoạt động thật, tạo cảm giác chuyên nghiệp và sống động cho hero phụ hoặc hero alternate."),
                candidate("gap-mat-ky-niem-69-nam-ngay-thay-thuoc-viet-nam-27-2-1955-27-2-2024", "Ảnh sự kiện bệnh viện thật, phù hợp làm hero phụ hoặc spotlight card."),
            ],
            "about": [
                candidate("lich-su-hinh-thanh-va-phat-trien", "Ảnh gắn với narrative lịch sử, phù hợp section about/history."),
                candidate("hinh-anh-hoat-dong-cua-benh-vien", "Ảnh gallery nền tảng, phù hợp collage about khi kể về hoạt động bệnh viện."),
                candidate("hoat-dong-cua-cac-to-chuc-dang-doan-the", "Ảnh thật giàu bối cảnh nội bộ, phù hợp kể về tổ chức và đời sống bệnh viện."),
            ],
            "news": [
                candidate("benh-vien-y-hoc-co-truyen-tinh-nam-dinh-to-chuc-thanh-cong-hoi-thi-doi-moi-phong-cach-thai-do-phuc-vu-cua-nhan-vien-y-te-theo-aidet", "Ảnh hoạt động thật, phù hợp card tin bệnh viện."),
                candidate("to-chuc-thuc-hien-tich-hop-so-suc-khoe-dien-tu-tren-vneid-tai-benh-vien-y-hoc-co-truyen-tinh-nam-dinh%c2%b7", "Ảnh phản ánh hoạt động hiện đại, phù hợp block news/progress."),
                candidate("%f0%9f%8c%bf-benh-vien-y-hoc-co-truyen-don-tiep-doan-truong-dai-hoc-baylor-hoa-ky-%e2%9c%a8", "Ảnh thật có sức hút thị giác, phù hợp bài nổi bật ở news hub."),
            ],
            "contact": [
                candidate("loi-gioi-thieu", "Ứng viên an toàn cho background contact vì gắn với nhận diện bệnh viện tổng quan."),
                candidate("lich-su-hinh-thanh-va-phat-trien", "Có thể dùng cho contact/about nếu cần chất liệu kiến trúc hoặc lịch sử."),
                candidate("hinh-anh-hoat-dong-cua-benh-vien", "Phù hợp phương án contact dùng ảnh hoạt động bệnh viện thay vì stock clinic."),
            ],
        },
    }


def build_redirect_lookup(
    redirects_data: dict[str, Any],
    posts_data: dict[str, Any],
    pages_data: dict[str, Any],
) -> dict[str, str]:
    lookup: dict[str, str] = {}
    for redirect in redirects_data["items"]:
        lookup[redirect["from"]] = redirect["to"]
        lookup[f"{LEGACY_BASE_URL}{redirect['from']}"] = redirect["to"]
    for post in posts_data["items"]:
        lookup[post["legacyPath"]] = post["route"]
        lookup[post["legacyUrl"]] = post["route"]
    for page in pages_data["legacyPages"]:
        lookup[page["legacyPath"]] = page["route"]
        lookup[page["legacyUrl"]] = page["route"]
    return lookup


def build_content_migrate_audit_report(
    posts_data: dict[str, Any],
    pages_data: dict[str, Any],
    media_manifest: dict[str, Any],
    redirects_data: dict[str, Any],
) -> dict[str, Any]:
    runtime_pages = [page for page in pages_data["legacyPages"] if page["status"] != "legacy-demo-ignore"]
    runtime_entries = [*posts_data["items"], *runtime_pages]
    runtime_routes = {
        "/",
        "/gioi-thieu",
        "/chuyen-khoa",
        "/lien-he",
        *CONTENT_TYPE_ROUTES.values(),
        *(page["route"] for page in runtime_pages),
        *(page["route"] for page in pages_data["plannedDepartmentPages"]),
        *(post["route"] for post in posts_data["items"]),
    }
    redirect_lookup = build_redirect_lookup(redirects_data, posts_data, pages_data)
    media_urls = {item["sourceUrl"] for item in media_manifest["items"]}

    upload_urls: set[str] = set()
    missing_uploads: list[dict[str, str]] = []
    for entry in runtime_entries:
        urls = {normalize_legacy_url(url) for url in entry.get("attachmentUrls", []) if is_upload_url(url)}
        urls.update(
            normalize_legacy_url(url)
            for url in extract_links(entry.get("contentHtml", ""))
            if is_upload_url(url)
        )
        for url in urls:
            upload_urls.add(url)
            if url not in media_urls:
                missing_uploads.append(
                    {
                        "route": entry["route"],
                        "title": entry["title"],
                        "url": url,
                    }
                )

    internal_link_counts = {
        "totalAnchors": 0,
        "resolvedInternalLinks": 0,
        "unmappedInternalLinks": 0,
        "uploadLinks": 0,
        "externalLinks": 0,
        "ignoredDisposableLinks": 0,
        "unsafeLinks": 0,
    }
    unmapped_internal_samples: list[dict[str, str]] = []

    for entry in runtime_entries:
        for link in extract_anchor_links(entry.get("contentHtml", "")):
            href = link["href"]
            label = link["label"]
            internal_link_counts["totalAnchors"] += 1

            if has_unsafe_scheme(href):
                internal_link_counts["unsafeLinks"] += 1
                continue

            if is_disposable_share_url(href):
                internal_link_counts["ignoredDisposableLinks"] += 1
                continue

            normalized_href = normalize_legacy_url(href)
            if is_upload_url(normalized_href):
                internal_link_counts["uploadLinks"] += 1
                continue

            parsed = urlparse(normalized_href)
            if parsed.scheme in {"http", "https"}:
                host = (parsed.hostname or "").lower()
                if host and host not in LEGACY_HOSTS:
                    internal_link_counts["externalLinks"] += 1
                    continue
            elif not normalized_href.startswith("/"):
                internal_link_counts["externalLinks"] += 1
                continue

            normalized_key = normalize_lookup_key(label)
            normalized_path = normalize_route_path(normalized_href)
            if normalized_key in DEPARTMENT_LINK_MAP and normalized_path == "/":
                internal_link_counts["resolvedInternalLinks"] += 1
                continue

            resolved_target = (
                redirect_lookup.get(normalized_href)
                or redirect_lookup.get(legacy_path(normalized_href))
                or redirect_lookup.get(normalized_path)
            )
            if resolved_target or normalized_path in runtime_routes:
                internal_link_counts["resolvedInternalLinks"] += 1
                continue

            internal_link_counts["unmappedInternalLinks"] += 1
            if len(unmapped_internal_samples) < 20:
                unmapped_internal_samples.append(
                    {
                        "route": entry["route"],
                        "title": entry["title"],
                        "href": href,
                        "label": label,
                    }
                )

    return {
        "generatedAt": iso_now(),
        "runtimeContentCoverage": {
            "posts": len(posts_data["items"]),
            "runtimeLegacyPages": len(runtime_pages),
            "ignoredLegacyDemoPages": [
                {"slug": page["slug"], "title": page["title"], "route": page["route"]}
                for page in pages_data["legacyPages"]
                if page["status"] == "legacy-demo-ignore"
            ],
        },
        "attachmentCoverage": {
            "uploadAttachmentUrlsInContent": len(upload_urls),
            "foundInMediaManifest": len(upload_urls) - len(missing_uploads),
            "missingCount": len(missing_uploads),
            "missingItems": missing_uploads,
        },
        "internalLinkAudit": {
            **internal_link_counts,
            "unmappedSamples": unmapped_internal_samples,
        },
    }


def write_json(path: Path, payload: dict[str, Any]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def main() -> None:
    overrides = load_overrides()
    content_items = load_jsonl(CONTENT_JSONL)
    media_items = load_jsonl(MEDIA_JSONL)
    api_posts = load_json(API_POSTS)
    api_pages = load_json(API_PAGES)
    api_media = load_json(API_MEDIA)
    api_categories = load_json(API_CATEGORIES)
    asset_downloads = load_asset_downloads()

    DERIVED_ROOT.mkdir(parents=True, exist_ok=True)

    media_manifest, media_by_id = build_media_manifest(media_items, api_media, asset_downloads)
    posts_data, post_counts = build_posts(content_items, api_posts, media_by_id, overrides)
    pages_data = build_pages(content_items, api_pages, api_posts, media_by_id, overrides)
    categories_data = build_categories(api_categories, post_counts)
    redirects_data = build_redirects(pages_data, posts_data, api_categories)
    navigation_data = build_navigation()
    homepage_data = build_homepage()
    site_config = build_site_config(post_counts)
    asset_shortlists = build_asset_shortlists(content_items, media_by_id)
    content_migrate_audit = build_content_migrate_audit_report(
        posts_data,
        pages_data,
        media_manifest,
        redirects_data,
    )

    write_json(DERIVED_ROOT / "site-config.json", site_config)
    write_json(DERIVED_ROOT / "navigation.json", navigation_data)
    write_json(DERIVED_ROOT / "homepage.json", homepage_data)
    write_json(DERIVED_ROOT / "pages.json", pages_data)
    write_json(DERIVED_ROOT / "posts.json", posts_data)
    write_json(DERIVED_ROOT / "categories.json", categories_data)
    write_json(DERIVED_ROOT / "redirects.json", redirects_data)
    write_json(DERIVED_ROOT / "media-manifest.json", media_manifest)
    write_json(DERIVED_ROOT / "asset-shortlists.json", asset_shortlists)
    write_json(DERIVED_ROOT / "visual-guidelines.json", VISUAL_GUIDELINES)
    write_json(DERIVED_ROOT / "_reports" / "content-migrate-audit.json", content_migrate_audit)

    summary = {
        "generatedAt": iso_now(),
        "contentItems": len(content_items),
        "mediaItems": len(media_items),
        "derivedPosts": len(posts_data["items"]),
        "derivedLegacyPages": len(pages_data["legacyPages"]),
        "plannedDepartmentPages": len(pages_data["plannedDepartmentPages"]),
        "redirects": redirects_data["count"],
        "contentMigrateAuditMissingAttachments": content_migrate_audit["attachmentCoverage"]["missingCount"],
        "contentMigrateAuditUnmappedInternalLinks": content_migrate_audit["internalLinkAudit"]["unmappedInternalLinks"],
    }
    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
