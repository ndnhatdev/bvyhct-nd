# Checklist hoàn thành dự án

## 1. Mục tiêu checklist

Checklist này dùng như danh sách thực thi cuối để hoàn thành dự án từ bộ tài liệu hiện tại tới website mới có thể launch.

## 2. Checklist tổng

## 2.1 Chốt tài liệu

- [x] Xác nhận bộ docs `01` đến `09` là nguồn quyết định chính thức
- [x] Xác nhận `11-mo-rong-outline-section-homepage.md` là outline homepage mở rộng chính thức cho giai đoạn build UI
- [x] Xác nhận `11-baseline-thuc-thi-2-1-den-2-4.md` là baseline implementation cho giai đoạn dữ liệu và visual foundation
- [x] Chốt rule cuối cho homepage: `flat card`, không bo góc card, không shadow card
- [x] Chốt IA mới theo tài liệu `02`
- [x] Chốt vai trò repo: `docs/`, `template/`, `benhvienyhoccotruyennd.com/`, `apps/web/`, `data/derived/`

## 2.2 Chốt dữ liệu

- [x] Xác nhận lại `benhvienyhoccotruyennd.com/` là raw source chính thức
- [x] Phân loại toàn bộ content từ `content-items.jsonl`
- [x] Phân loại toàn bộ media từ `media-items.jsonl`
- [x] Đồng bộ lại mapping section `feed được ngay` và `phải curated` giữa baseline dữ liệu và outline homepage mở rộng
- [x] Xác nhận chưa mở section `Bài thuốc` riêng nếu chưa có kho nội dung chuyên môn đủ dày
- [x] Tạo mapping category cũ sang content type mới
- [x] Lập danh sách trang tĩnh phải dựng thật
- [x] Lập danh sách slug cũ cần redirect

## 2.3 Tạo lớp dữ liệu cho app

- [x] Thiết kế schema cho `data/derived/site-config.json`
- [x] Thiết kế schema cho `data/derived/navigation.json`
- [x] Thiết kế schema cho `data/derived/homepage.json`
- [x] Thiết kế schema cho `data/derived/pages.json`
- [x] Thiết kế schema cho `data/derived/posts.json`
- [x] Thiết kế schema cho `data/derived/categories.json`
- [x] Thiết kế schema cho `data/derived/redirects.json`
- [x] Viết script sinh `data/derived` từ raw crawl
- [x] Thiết lập boundary check để app tương lai không đọc trực tiếp raw crawl
- [ ] Xác nhận runtime thực tế của `apps/web` chỉ đọc dữ liệu từ `data/derived`
- [x] Đồng bộ `homepage.json` và generator theo outline homepage mở rộng `14` section

## 2.4 Chốt asset và visual

- [x] Chốt shortlist semantic ảnh thật cho hero
- [x] Chốt shortlist semantic ảnh thật cho about
- [x] Chốt shortlist semantic ảnh thật cho news
- [x] Chốt shortlist semantic ảnh thật cho contact
- [x] Chốt baseline hệ icon cổ truyền/y tế trong `visual-guidelines.json`
- [x] Chốt baseline hệ motif `trống đồng`, `sen`, `âm dương`, `thảo dược` trong `visual-guidelines.json`
- [ ] Review và duyệt crop cuối cho shortlist ảnh theo từng section
- [ ] Sản xuất asset icon thành phẩm để app sử dụng trực tiếp
- [ ] Sản xuất asset motif thành phẩm để app sử dụng trực tiếp
- [x] Chốt palette màu cuối
- [x] Chốt typography cuối

## 2.5 Scaffold app mới

- [x] Tạo `apps/web`
- [x] Khởi tạo Next.js App Router + TypeScript
- [x] Thiết lập linting ở app và format baseline ở workspace root
- [x] Thiết lập `src/app`
- [x] Thiết lập `src/components`
- [x] Thiết lập `src/features`
- [x] Thiết lập `src/lib/content` ở mức scaffold thư mục
- [x] Thiết lập `src/lib/seo` ở mức scaffold thư mục
- [x] Thiết lập `src/styles`
- [x] Thiết lập `public/media`, `public/icons`, `public/motifs` ở mức scaffold
- [x] Thêm content loaders thật trong `src/lib/content`
- [x] Thêm SEO helpers thật trong `src/lib/seo`
- [x] Chốt phạm vi `format` để không quét raw crawl và file tham chiếu ngoài app
- [x] Bổ sung ignore cho build artifacts local như `.next/` và `*.tsbuildinfo`

## 2.6 Dựng SEO layer

- [x] Tạo metadata chung cho site
- [x] Tạo `generateMetadata` cho route động
- [x] Tạo `sitemap.ts`
- [x] Tạo `robots.ts`
- [x] Tạo `manifest.ts`
- [x] Tạo canonical rule
- [x] Tạo Open Graph metadata
- [x] Tạo JSON-LD cho organization
- [x] Tạo JSON-LD cho article
- [x] Tạo breadcrumb metadata
- [x] Nạp redirect map từ `data/derived/redirects.json`
- [ ] Cho phép override `siteUrl/baseUrl` theo environment cho canonical, sitemap, robots, JSON-LD và manifest
- [ ] Đồng bộ noindex staging/preview ở metadata hoặc header, không chỉ ở `robots.txt`
- [ ] Nâng cấp `Organization JSON-LD` sang `PostalAddress` và contact point rõ cấu trúc
- [ ] Bổ sung bộ icon raster (`png`) cho favicon, apple-touch và manifest
- [ ] Rà lại schema type theo nhóm nội dung để tránh dùng `Article` quá chung cho mọi route detail

## 2.7 Dựng giao diện cốt lõi

- [x] Dựng header
- [x] Dựng footer
- [ ] Dựng homepage theo mapping mới và outline mở rộng `14` section
- [x] Dựng section `Mốc son - phần thưởng cao quý`
- [x] Dựng section `Phương pháp điều trị YHCT nổi bật`
- [x] Dựng section `Hướng dẫn người bệnh / danh mục giá`
- [x] Dựng section `Thông tin thuốc / cảnh báo thuốc`
- [x] Dựng section `Thư viện ảnh hoạt động`
- [x] Dựng trang giới thiệu
- [x] Dựng listing `tin tức`
- [x] Dựng listing `thông báo`
- [x] Dựng listing `công khai`
- [x] Dựng listing `thông tin thuốc`
- [x] Dựng listing `thư viện ảnh`
- [x] Dựng trang liên hệ
- [ ] Dựng trang chuyên khoa/phòng ban
- [ ] Tách riêng section `CTA đăng ký khám / liên hệ nhanh` trên homepage
- [ ] Bổ sung section `FAQ / giải đáp nhanh` trên homepage
- [ ] Refactor homepage để đọc `homepage.json` nhiều hơn, không chỉ section hero
- [ ] Hoàn thiện detail `chuyên khoa/phòng ban`, bỏ trạng thái shell/noindex khi có content thật
- [ ] Nâng UI page con khỏi mức template generic `PageHero + SummaryGrid + RichContentView`
- [ ] Dọn warning eslint còn lại để khôi phục quality gate `lint`

## 2.8 Migrate nội dung

- [x] Migrate bài viết `tin tức`
- [x] Migrate bài viết `thông báo`
- [x] Migrate bài viết `công khai`
- [x] Migrate bài viết `thông tin thuốc`
- [x] Migrate trang tĩnh
- [x] Migrate thư viện ảnh
- [x] Migrate file đính kèm public cần giữ
- [x] Kiểm tra các link nội bộ sau migrate
- [x] Bổ sung `2` upload PDF còn thiếu vào `media-manifest` và xác minh lại 2 route bị ảnh hưởng
- [x] Loại hoặc đánh dấu `Mega Shop` và `Blog` là page demo cũ, không phải static page production
- [x] Tạo report audit migrated links và attachment coverage trong `data/derived/_reports`

## 2.9 QA

- [x] Kiểm tra toàn bộ route chính trên desktop
- [x] Kiểm tra toàn bộ route chính trên mobile
- [x] Kiểm tra không còn text demo tiếng Anh
- [x] Kiểm tra không còn icon sai chuyên ngành
- [x] Kiểm tra ảnh không vỡ, không crop sai
- [x] Kiểm tra hover effect đúng rule template đã chốt
- [x] Kiểm tra homepage lấy đúng dữ liệu thật
- [x] Spot-check ít nhất `30` bài đại diện
- [x] Spot-check ít nhất `20` file đính kèm
- [x] Kiểm tra redirect hoạt động đúng
- [x] Kiểm tra sitemap và robots sinh đúng
- [x] Kiểm tra metadata từng nhóm trang
- [x] Kiểm tra hiệu năng mức chấp nhận được

## 2.10 Launch

- [x] Chốt domain và canonical cuối
- [x] Chốt redirect production
- [x] Chốt robots production
- [x] Chốt sitemap production
- [x] Backup dữ liệu và redirect map
- [ ] Deploy bản staging
- [ ] UAT trên staging
- [ ] Deploy production
- [ ] Theo dõi lỗi sau launch

## 3. Điều kiện để coi là hoàn thành

- [ ] Bộ docs không còn xung đột định hướng
- [ ] Source tree mới được scaffold đúng vai trò
- [ ] App mới không phụ thuộc trực tiếp vào raw crawl
- [ ] Nội dung cũ đã được migrate theo IA mới
- [ ] Visual mới đã bỏ hoàn toàn cảm giác demo generic
- [ ] SEO cơ bản và redirect đã sẵn sàng
- [ ] Có thể bàn giao cho đội phát triển hoặc tiếp tục build ngay
