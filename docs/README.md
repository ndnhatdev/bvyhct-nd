# Tài liệu dự án tái thiết website Bệnh viện Y học Cổ truyền Nam Định

Bộ tài liệu này chốt đầu bài cho dự án xây dựng lại website `https://benhvienyhoccotruyennd.com/` trên nền giao diện tham chiếu Medipro, nhưng vẫn giữ lại toàn bộ nội dung đã crawl từ website cũ.

## Phạm vi

- Nguồn dữ liệu site cũ: `D:\projects\internal\bvyhct-nd\benhvienyhoccotruyennd.com`
- Nguồn giao diện mẫu: `D:\projects\internal\bvyhct-nd\template`
- Mục tiêu: thay đổi cấu trúc thông tin, trải nghiệm và hình ảnh thương hiệu; không làm mất nội dung cũ.

## Tài liệu trong thư mục này

- [01-tong-quan-du-an.md](D:/projects/internal/bvyhct-nd/docs/01-tong-quan-du-an.md)
  Tóm tắt mục tiêu, hiện trạng, nguồn dữ liệu, phạm vi và nguyên tắc ra quyết định.
- [02-kien-truc-noi-dung-va-migrate.md](D:/projects/internal/bvyhct-nd/docs/02-kien-truc-noi-dung-va-migrate.md)
  Phân tích content audit, kiến trúc thông tin mới và cách map dữ liệu cũ sang site mới.
- [03-dinh-huong-giao-dien-va-hinh-anh.md](D:/projects/internal/bvyhct-nd/docs/03-dinh-huong-giao-dien-va-hinh-anh.md)
  Định hướng UI/UX, phong cách hình ảnh và cách Việt hóa theme Medipro theo ngữ cảnh y học cổ truyền.
- [04-lo-trinh-trien-khai.md](D:/projects/internal/bvyhct-nd/docs/04-lo-trinh-trien-khai.md)
  Lộ trình triển khai, thứ tự ưu tiên, đầu ra theo giai đoạn và checklist bàn giao.
- [05-ra-soat-section-homepage-va-chat-lieu.md](D:/projects/internal/bvyhct-nd/docs/05-ra-soat-section-homepage-va-chat-lieu.md)
  Rà soát `10` section của homepage Medipro, chỉ rõ section nào dùng chất liệu gì, crop ảnh ra sao, có nên có bóng hay không.
- [06-brief-asset-co-truyen.md](D:/projects/internal/bvyhct-nd/docs/06-brief-asset-co-truyen.md)
  Brief sản xuất asset nền, icon và ornament cổ truyền để thay thế asset demo hiện tại.
- [07-audit-card-shadow-radius.md](D:/projects/internal/bvyhct-nd/docs/07-audit-card-shadow-radius.md)
  Audit nhóm card trên homepage Medipro và triển khai rule mới: bỏ bóng, bỏ bo góc, giữ nguyên cấu trúc section.
- [08-phuong-an-nextjs-seo-va-source-tree.md](D:/projects/internal/bvyhct-nd/docs/08-phuong-an-nextjs-seo-va-source-tree.md)
  Tổng hợp bộ docs hiện có, đánh giá phương án Next.js cho SEO, và chốt cấu trúc source tách biệt giữa docs, raw crawl, template và app mới.
- [09-ra-soat-xung-dot-va-chuan-hoa-tai-lieu.md](D:/projects/internal/bvyhct-nd/docs/09-ra-soat-xung-dot-va-chuan-hoa-tai-lieu.md)
  Audit chéo bộ tài liệu, chỉ ra các nhóm lệch chính và chốt cách chuẩn hóa để docs khớp nhau.
- [10-checklist-hoan-thanh-du-an.md](D:/projects/internal/bvyhct-nd/docs/10-checklist-hoan-thanh-du-an.md)
  Checklist tổng để hoàn thành dự án từ dữ liệu, source tree, app mới, SEO, migrate nội dung đến QA và launch.
- [11-baseline-thuc-thi-2-1-den-2-4.md](D:/projects/internal/bvyhct-nd/docs/11-baseline-thuc-thi-2-1-den-2-4.md)
  Chuyển checklist `2.1` đến `2.4` thành baseline thực thi thật: khóa authority docs, IA, repo roles, schema `data/derived`, script sinh dữ liệu và visual foundation.
- [11-mo-rong-outline-section-homepage.md](D:/projects/internal/bvyhct-nd/docs/11-mo-rong-outline-section-homepage.md)
  Phân tích khả năng bổ sung thêm section từ dữ liệu crawl hiện có, chốt section nào làm ngay được, section nào cần biên tập thêm, và outline homepage mở rộng lên `14` section.

## Dữ liệu nền đã có

- `278` content items chuẩn hóa trong `imports/content-items.jsonl`
- `987` media items chuẩn hóa trong `imports/media-items.jsonl`
- `288` HTML public pages để đối chiếu layout/nội dung cũ
- `2079` asset public đã tải về local

## Kết luận ngắn

Dự án này không phải thay theme đơn thuần. Đây là bài toán:

- giữ nguyên nội dung công khai đang tồn tại,
- làm lại kiến trúc thông tin để người dùng tìm đúng thứ họ cần,
- thay toàn bộ lớp nhận diện để website mang tinh thần bệnh viện y học cổ truyền Việt Nam,
- loại bỏ cảm giác template quốc tế generic của Medipro.

## Trạng thái asset cổ truyền hiện tại

Hiện tại repo chưa có sẵn bộ asset thiết kế dùng được ngay cho:

- trống đồng,
- hoa sen,
- âm dương,
- kim châm,
- bấm huyệt,
- thảo dược,
- con rắn y học.

Những gì đang có mới là:

- asset demo của Medipro,
- ảnh thật đã crawl từ website cũ,
- tài liệu định hướng để sản xuất bộ asset mới.
