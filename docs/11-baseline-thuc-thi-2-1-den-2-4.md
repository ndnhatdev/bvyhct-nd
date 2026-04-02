# Baseline thực thi checklist 2.1 đến 2.4

Tài liệu này chuyển checklist trong `10-checklist-hoan-thanh-du-an.md` thành baseline thực thi thật để đội triển khai có thể bám ngay vào dữ liệu, IA, lớp dữ liệu dẫn xuất và visual foundation.

## 1. Phạm vi đã chốt trong baseline này

Baseline này hoàn thành và khóa các hạng mục sau:

- `2.1` Chốt tài liệu và vai trò từng lớp trong repo.
- `2.2` Chốt raw source, rule phân loại nội dung/media, mapping category cũ sang content type mới, danh sách page cần dựng thật, danh sách redirect cũ sang mới.
- `2.3` Chốt schema và file đầu ra của lớp `data/derived`, đồng thời thêm script sinh dữ liệu từ raw crawl.
- `2.4` Chốt shortlist ảnh thật theo section chính, visual guidelines, palette, typography, icon system và motif system ở mức baseline triển khai.

## 2. Quyền lực tài liệu chính thức

Các tài liệu `01` đến `09` trong `docs/` là nguồn quyết định chính thức cho giai đoạn này.

### Bộ docs authoritative

1. `docs/01-tong-quan-du-an.md`
2. `docs/02-kien-truc-noi-dung-va-migrate.md`
3. `docs/03-dinh-huong-giao-dien-va-hinh-anh.md`
4. `docs/04-lo-trinh-trien-khai.md`
5. `docs/05-ra-soat-section-homepage-va-chat-lieu.md`
6. `docs/06-brief-asset-co-truyen.md`
7. `docs/07-audit-card-shadow-radius.md`
8. `docs/08-phuong-an-nextjs-seo-va-source-tree.md`
9. `docs/09-ra-soat-xung-dot-va-chuan-hoa-tai-lieu.md`

`docs/10-checklist-hoan-thanh-du-an.md` tiếp tục là checklist thực thi. Tài liệu này (`11`) là lớp chốt baseline để biến checklist `2.1` đến `2.4` thành artefact vận hành được.

Trong giai đoạn build UI, tài liệu này là baseline implementation để đối chiếu với `homepage.json` và `navigation.json`.

Outline homepage mở rộng chính thức tiếp tục nằm ở:

- `docs/11-mo-rong-outline-section-homepage.md`

## 3. Kết luận 2.1 đã khóa

### 3.1 Rule homepage cuối

Homepage dùng rule cuối đã được khóa trong `05`, `07`, `09`:

- `flat card`
- không bo góc card/panel chính
- không dùng shadow để tạo nổi khối card
- `hero/about` vẫn được phép giữ crop ảnh `pill/capsule`
- image lớn đứng độc lập ngoài card có thể bo mềm theo ngữ cảnh

### 3.2 IA và route public baseline

IA public baseline dùng để sinh `navigation.json`, `homepage.json`, `pages.json`, `posts.json`:

- `/`
- `/gioi-thieu`
- `/chuyen-khoa`
- `/tin-tuc`
- `/thong-bao`
- `/dau-thau-mua-sam`
- `/cong-khai`
- `/hoat-dong-doan-the`
- `/thong-tin-thuoc`
- `/thu-vien-anh`
- `/lien-he`

### 3.3 Vai trò repo

| Đường dẫn | Vai trò |
|---|---|
| `docs/` | lớp quyết định sản phẩm và chuẩn triển khai |
| `template/` | lớp tham chiếu Medipro, không phải app production |
| `benhvienyhoccotruyennd.com/` | raw crawl source of truth, không sửa tay |
| `apps/web/` | app mới sẽ deploy ở giai đoạn tiếp theo |
| `data/derived/` | application content layer để app tiêu thụ |

## 4. Kết luận 2.2 đã chốt

### 4.1 Raw source chính thức

Raw source chính thức của dự án là:

- `benhvienyhoccotruyennd.com/imports/content-items.jsonl`
- `benhvienyhoccotruyennd.com/imports/media-items.jsonl`
- `benhvienyhoccotruyennd.com/api/posts.json`
- `benhvienyhoccotruyennd.com/api/pages.json`
- `benhvienyhoccotruyennd.com/api/media.json`
- `benhvienyhoccotruyennd.com/api/categories.json`
- `benhvienyhoccotruyennd.com/html/**`
- `benhvienyhoccotruyennd.com/assets/**`

### 4.2 Content type baseline

Rule phân loại cuối dùng trong generator ưu tiên theo thứ tự:

1. `Page`
2. `DrugSafetyPost`
3. `Gallery`
4. `ActivityPost`
5. `PublicDisclosure`
6. `ProcurementNotice`
7. `Notice`
8. `Post`

### 4.3 Mapping category cũ sang baseline mới

| Category cũ | Mapping chính |
|---|---|
| `Giới thiệu` | `Page` |
| `Cơ cấu - Tổ chức` | `Page` |
| `Hình ảnh` | `Gallery` |
| `Hoạt động` | `ActivityPost` |
| `Thông tin thuốc` | `DrugSafetyPost` |
| `Tin tức` | tách tiếp bằng rule thành `PublicDisclosure`, `ProcurementNotice`, `Notice`, `Post` |

### 4.4 Trang tĩnh phải dựng thật

Baseline page cần có trong lớp dữ liệu:

- trang nền tảng: `Trang chủ`, `Liên hệ`, `Giới thiệu`, `Cơ cấu tổ chức`
- page thật từ dữ liệu cũ: `Lời giới thiệu`, `Lịch sử hình thành và phát triển`, `Những phần thưởng cao quý`, `Cơ cấu tổ chức của bệnh viện`
- landing page tối thiểu phải dựng: `Ban giám đốc`, `Phòng Tài chính – Kế toán`, `Phòng Kế hoạch Tổng hợp`, `Phòng Điều dưỡng`, `Phòng Hành chính – Tổ chức`, `Khoa Nội`, `Khoa Ngoại`, `Khoa Nhi – Thận`, `Khoa Châm cứu`, `Khoa Phụ`, `Khoa Phục hồi chức năng`

### 4.5 Section nào feed được ngay, section nào phải curated

Sau khi đồng bộ generator với outline homepage mở rộng, contract homepage baseline hiện dùng `14` section và khóa thêm `deliveryMode` tại `homepage.json`.

#### Feed được ngay từ `data/derived`

- `quick-links`
- `departments`
- `drug-safety`
- `gallery`
- `news-hub`

#### Hybrid: dùng dữ liệu thật nhưng vẫn cần bố cục/biên tập có chủ đích

- `about`
- `milestones-awards`
- `contact`

#### Phải curated / biên tập thêm

- `hero`
- `treatment-methods`
- `cta-band`
- `process`
- `patient-guide`
- `faq`

Lý do:

- các section này cần câu chữ sản phẩm, cấu trúc UX và thứ tự trình bày mới,
- raw crawl không đủ để đổ thẳng mà vẫn sạch,
- phần `hybrid` dùng dữ liệu thật nhưng vẫn cần layout logic và chọn lọc nội dung có chủ đích.

### 4.6 Xác nhận chưa mở section `Bài thuốc` riêng

Giai đoạn này **không mở section `Bài thuốc` riêng**.

Lý do:

- raw source hiện chỉ xác nhận nhóm `Thông tin thuốc`,
- chưa có kho nội dung chuyên môn đủ dày và taxonomy riêng ổn định cho `Bài thuốc`,
- mở sớm sẽ làm IA phình ra trước khi có data thật.

### 4.7 Redirect baseline

Redirect `301` là bắt buộc cho:

- slug bài/trang public cũ khi route mới thay đổi
- category archive cũ `/category/**`
- page cũ `blog` → `tin-tuc`
- intro pages cũ → nested routes trong `/gioi-thieu/**`

Danh sách redirect thực thi được sinh tại:

- `../data/derived/redirects.json`

## 5. Kết luận 2.3 đã chốt

### 5.1 Các file dữ liệu dẫn xuất chính

Generator sinh ra các file chính sau trong `data/derived/`:

- `site-config.json`
- `navigation.json`
- `homepage.json`
- `pages.json`
- `posts.json`
- `categories.json`
- `redirects.json`
- `media-manifest.json`
- `asset-shortlists.json`
- `visual-guidelines.json`

### 5.2 Schema

Schema baseline nằm tại:

- `../data/derived/schemas/site-config.schema.json`
- `../data/derived/schemas/navigation.schema.json`
- `../data/derived/schemas/homepage.schema.json`
- `../data/derived/schemas/pages.schema.json`
- `../data/derived/schemas/posts.schema.json`
- `../data/derived/schemas/categories.schema.json`
- `../data/derived/schemas/redirects.schema.json`
- `../data/derived/schemas/media-manifest.schema.json`
- `../data/derived/schemas/asset-shortlists.schema.json`
- `../data/derived/schemas/visual-guidelines.schema.json`

### 5.3 Script baseline

- Generator dữ liệu: `../scripts/content/generate-derived-data.py`
- Boundary check app/runtime: `../scripts/content/check-app-data-boundary.py`
- Manual override file: `../scripts/content/config/overrides.json`

### 5.4 Boundary report

Kết quả kiểm tra boundary hiện tại được ghi tại:

- `../data/derived/_reports/app-data-boundary.json`

## 6. Kết luận 2.4 đã chốt

### 6.1 Shortlist ảnh thật

Shortlist baseline được lưu trong:

- `../data/derived/asset-shortlists.json`

Đây là shortlist theo ngữ nghĩa nội dung và featured media hiện có trong raw crawl, dùng để đội UI chọn crop cuối trong giai đoạn build `apps/web`.

### 6.2 Visual baseline

Visual baseline chính thức được lưu trong:

- `../data/derived/visual-guidelines.json`

Nội dung đã khóa gồm:

- palette màu cuối
- typography cuối
- icon system baseline
- motif system baseline
- rule image crop và flat-card

## 7. Trạng thái repo sau baseline này

- `apps/web/` chưa được scaffold ở giai đoạn này.
- `data/derived/` là lớp được tạo mới để khóa data contract cho app tương lai.
- boundary check được thêm để đảm bảo app tương lai không đọc trực tiếp raw crawl.
- các ngoại lệ phân loại/route về sau phải đi qua `scripts/content/config/overrides.json`, không sửa tay JSON đã generate.

## 8. Kết luận

Sau baseline này, checklist `2.1` đến `2.4` không còn ở trạng thái “ý tưởng cần làm”, mà đã có:

- tài liệu chốt quyết định,
- schema contract,
- script sinh dữ liệu,
- danh sách page/redirect,
- visual foundation để đội tiếp tục scaffold `apps/web` và build thật.
