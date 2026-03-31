# Checklist hoàn thành dự án

## 1. Mục tiêu checklist

Checklist này dùng như danh sách thực thi cuối để hoàn thành dự án từ bộ tài liệu hiện tại tới website mới có thể launch.

## 2. Checklist tổng

## 2.1 Chốt tài liệu

- [ ] Xác nhận bộ docs `01` đến `09` là nguồn quyết định chính thức
- [ ] Xác nhận tài liệu `11` là outline homepage mở rộng chính thức cho giai đoạn build UI
- [ ] Chốt rule cuối cho homepage: `flat card`, không bo góc card, không shadow card
- [ ] Chốt IA mới theo tài liệu `02`
- [ ] Chốt vai trò repo: `docs/`, `template/`, `benhvienyhoccotruyennd.com/`, `apps/web/`, `data/derived/`

## 2.2 Chốt dữ liệu

- [ ] Xác nhận lại `benhvienyhoccotruyennd.com/` là raw source chính thức
- [ ] Phân loại toàn bộ content từ `content-items.jsonl`
- [ ] Phân loại toàn bộ media từ `media-items.jsonl`
- [ ] Xác nhận section nào `feed được ngay` và section nào `phải curated` theo tài liệu `11`
- [ ] Xác nhận chưa mở section `Bài thuốc` riêng nếu chưa có kho nội dung chuyên môn đủ dày
- [ ] Tạo mapping category cũ sang content type mới
- [ ] Lập danh sách trang tĩnh phải dựng thật
- [ ] Lập danh sách slug cũ cần redirect

## 2.3 Tạo lớp dữ liệu cho app

- [ ] Thiết kế schema cho `data/derived/site-config.json`
- [ ] Thiết kế schema cho `data/derived/navigation.json`
- [ ] Thiết kế schema cho `data/derived/homepage.json`
- [ ] Thiết kế schema cho `data/derived/pages.json`
- [ ] Thiết kế schema cho `data/derived/posts.json`
- [ ] Thiết kế schema cho `data/derived/categories.json`
- [ ] Thiết kế schema cho `data/derived/redirects.json`
- [ ] Viết script sinh `data/derived` từ raw crawl
- [ ] Kiểm tra app chỉ đọc dữ liệu từ `data/derived`

## 2.4 Chốt asset và visual

- [ ] Shortlist ảnh thật cho hero
- [ ] Shortlist ảnh thật cho about
- [ ] Shortlist ảnh thật cho news
- [ ] Shortlist ảnh thật cho contact
- [ ] Thiết kế bộ icon cổ truyền/y tế phù hợp nội dung thật
- [ ] Thiết kế bộ motif `trống đồng`, `sen`, `âm dương`, `thảo dược`
- [ ] Chốt palette màu cuối
- [ ] Chốt typography cuối

## 2.5 Scaffold app mới

- [ ] Tạo `apps/web`
- [ ] Khởi tạo Next.js App Router + TypeScript
- [ ] Thiết lập linting và format
- [ ] Thiết lập `src/app`
- [ ] Thiết lập `src/components`
- [ ] Thiết lập `src/features`
- [ ] Thiết lập `src/lib/content`
- [ ] Thiết lập `src/lib/seo`
- [ ] Thiết lập `src/styles`
- [ ] Thiết lập `public/media`, `public/icons`, `public/motifs`

## 2.6 Dựng SEO layer

- [ ] Tạo metadata chung cho site
- [ ] Tạo `generateMetadata` cho route động
- [ ] Tạo `sitemap.ts`
- [ ] Tạo `robots.ts`
- [ ] Tạo `manifest.ts`
- [ ] Tạo canonical rule
- [ ] Tạo Open Graph metadata
- [ ] Tạo JSON-LD cho organization
- [ ] Tạo JSON-LD cho article
- [ ] Tạo breadcrumb metadata
- [ ] Nạp redirect map từ `data/derived/redirects.json`

## 2.7 Dựng giao diện cốt lõi

- [ ] Dựng header
- [ ] Dựng footer
- [ ] Dựng homepage theo mapping mới và outline mở rộng `14` section
- [ ] Dựng section `Mốc son - phần thưởng cao quý`
- [ ] Dựng section `Phương pháp điều trị YHCT nổi bật`
- [ ] Dựng section `Hướng dẫn người bệnh / danh mục giá`
- [ ] Dựng section `Thông tin thuốc / cảnh báo thuốc`
- [ ] Dựng section `Thư viện ảnh hoạt động`
- [ ] Dựng trang giới thiệu
- [ ] Dựng listing `tin tức`
- [ ] Dựng listing `thông báo`
- [ ] Dựng listing `công khai`
- [ ] Dựng listing `thông tin thuốc`
- [ ] Dựng listing `thư viện ảnh`
- [ ] Dựng trang liên hệ
- [ ] Dựng trang chuyên khoa/phòng ban

## 2.8 Migrate nội dung

- [ ] Migrate bài viết `tin tức`
- [ ] Migrate bài viết `thông báo`
- [ ] Migrate bài viết `công khai`
- [ ] Migrate bài viết `thông tin thuốc`
- [ ] Migrate trang tĩnh
- [ ] Migrate thư viện ảnh
- [ ] Migrate file đính kèm public cần giữ
- [ ] Kiểm tra các link nội bộ sau migrate

## 2.9 QA

- [ ] Kiểm tra toàn bộ route chính trên desktop
- [ ] Kiểm tra toàn bộ route chính trên mobile
- [ ] Kiểm tra không còn text demo tiếng Anh
- [ ] Kiểm tra không còn icon sai chuyên ngành
- [ ] Kiểm tra ảnh không vỡ, không crop sai
- [ ] Kiểm tra hover effect đúng rule template đã chốt
- [ ] Kiểm tra homepage lấy đúng dữ liệu thật
- [ ] Spot-check ít nhất `30` bài đại diện
- [ ] Spot-check ít nhất `20` file đính kèm
- [ ] Kiểm tra redirect hoạt động đúng
- [ ] Kiểm tra sitemap và robots sinh đúng
- [ ] Kiểm tra metadata từng nhóm trang
- [ ] Kiểm tra hiệu năng mức chấp nhận được

## 2.10 Launch

- [ ] Chốt domain và canonical cuối
- [ ] Chốt redirect production
- [ ] Chốt robots production
- [ ] Chốt sitemap production
- [ ] Backup dữ liệu và redirect map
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
