# Phương án Next.js, SEO và cấu trúc source

## 1. Kết luận chốt

Có.

Bộ tài liệu hiện tại đã đủ để bắt đầu triển khai thật.

Hiện repo đã có đủ `4` lớp đầu vào quan trọng:

1. `docs/`
   chốt chiến lược, IA, visual direction, rollout
2. `benhvienyhoccotruyennd.com/`
   dữ liệu crawl gốc để migrate
3. `template/`
   khung giao diện Medipro để tái cấu trúc
4. các audit mới
   chốt rule visual, card, hover, chất liệu hình ảnh

Nói ngắn gọn:

- bài toán đã có hướng làm rõ,
- dữ liệu gốc đã có,
- khung UI tham chiếu đã có,
- việc còn thiếu chủ yếu là `source architecture`, `pipeline dữ liệu`, và `triển khai app mới`.

## 2. Đọc lại bộ docs hiện tại theo góc nhìn triển khai

### [01-tong-quan-du-an.md](D:/projects/internal/bvyhct-nd/docs/01-tong-quan-du-an.md)

Tài liệu này đã chốt đúng bản chất sản phẩm:

- không phải thay theme đơn thuần,
- phải giữ nội dung công khai của site cũ,
- phải thay cấu trúc thông tin,
- phải thay ngôn ngữ hình ảnh theo bệnh viện YHCT Việt Nam.

### [02-kien-truc-noi-dung-va-migrate.md](D:/projects/internal/bvyhct-nd/docs/02-kien-truc-noi-dung-va-migrate.md)

Đây là tài liệu quan trọng nhất để dựng app:

- đã có menu cấp 1, cấp 2,
- đã có mapping homepage,
- đã có mô hình content type,
- đã có rule migrate và redirect SEO.

Tài liệu này đủ để map sang routing thật của Next.js.

### [03-dinh-huong-giao-dien-va-hinh-anh.md](D:/projects/internal/bvyhct-nd/docs/03-dinh-huong-giao-dien-va-hinh-anh.md)

Tài liệu này là nền cho:

- design system,
- token màu,
- asset direction,
- icon direction,
- cấu trúc homepage mới trên khung Medipro.

### [04-lo-trinh-trien-khai.md](D:/projects/internal/bvyhct-nd/docs/04-lo-trinh-trien-khai.md)

Tài liệu này đã đúng thứ tự làm:

- chốt dữ liệu,
- chốt sản phẩm thông tin,
- Việt hóa giao diện,
- dựng giao diện,
- QA và bàn giao.

### [05-ra-soat-section-homepage-va-chat-lieu.md](D:/projects/internal/bvyhct-nd/docs/05-ra-soat-section-homepage-va-chat-lieu.md)

Tài liệu này đủ để dựng homepage thật theo section.

### [06-brief-asset-co-truyen.md](D:/projects/internal/bvyhct-nd/docs/06-brief-asset-co-truyen.md)

Tài liệu này đủ để tách việc sản xuất asset ra khỏi việc code app.

### [07-audit-card-shadow-radius.md](D:/projects/internal/bvyhct-nd/docs/07-audit-card-shadow-radius.md)

Tài liệu này chốt một rule visual cụ thể cho homepage:

- bỏ bóng,
- bỏ bo card,
- giữ cấu trúc Medipro.

## 3. Next.js có phù hợp không

Phù hợp.

Với bài toán hiện tại, `Next.js App Router + TypeScript` là lựa chọn tốt vì:

- mạnh cho website public cần SEO,
- hỗ trợ prerender rất tốt cho các trang nội dung,
- có metadata API rõ ràng cho title, description, open graph, robots,
- có `sitemap.xml`, `robots.txt`, `manifest` theo file convention,
- có `next/image` cho tối ưu ảnh,
- có `next/font` cho tối ưu font,
- phù hợp với cấu trúc site bệnh viện vốn thiên về nội dung công khai và cập nhật không quá dày theo thời gian thực.

## 4. Chốt kỹ thuật đề xuất

## 4.1 Framework

- `Next.js` dùng `App Router`
- `TypeScript`
- `Server Components` làm mặc định

## 4.2 Styling

Không nên chuyển toàn bộ sang Tailwind ở giai đoạn đầu.

Lý do:

- repo hiện đã có template HTML/CSS rõ ràng,
- các audit visual đang bám trên Medipro structure,
- chuyển sang Tailwind toàn bộ sẽ làm tăng công rewrite mà không tăng giá trị thực ngay.

Khuyến nghị thực dụng:

- dùng `CSS Modules` cho component mới,
- dùng `globals.css` và `tokens.css` cho token chung,
- chỉ trích xuất những gì cần từ Medipro, không bê nguyên theme CSS khổng lồ vào app mới.

## 4.3 Nội dung và dữ liệu

Giai đoạn đầu không nên dựng CMS trước.

Khuyến nghị:

- dùng dữ liệu crawl đã chuẩn hóa làm nguồn nội dung,
- tạo lớp `derived content` riêng để app dùng,
- sau khi site mới ổn định mới cân nhắc thêm CMS/headless admin.

Đây là hướng nhanh nhất và ít rủi ro nhất.

## 5. Phương án SEO nếu dùng Next.js

## 5.1 Hướng render nên dùng

Không nên làm kiểu client-rendered toàn site.

Nên dùng:

- prerender cho homepage,
- prerender cho trang tĩnh,
- prerender cho category hub,
- prerender cho bài viết public,
- ISR hoặc rebuild theo đợt cho các trang có thay đổi.

## 5.2 Những gì phải có trong app

1. `metadata` hoặc `generateMetadata` cho từng route
2. `sitemap.ts`
3. `robots.ts`
4. `manifest.ts`
5. canonical URL
6. Open Graph / Twitter metadata
7. JSON-LD cho:
   - `MedicalOrganization`
   - `BreadcrumbList`
   - `Article`
   - `FAQPage` nếu có section FAQ thật
8. hệ redirect từ slug cũ sang slug mới

## 5.3 Hướng tổ chức metadata

Khuyến nghị:

- metadata tĩnh cho các route tĩnh,
- `generateMetadata` cho route động như bài viết, category, trang chuyên khoa,
- metadata phải lấy từ content layer ở server, không lấy ở client.

## 5.4 Redirect SEO

Phải coi redirect là hạng mục bắt buộc, không phải tùy chọn.

Nguồn redirect sẽ lấy từ:

- slug cũ trong dữ liệu crawl,
- mapping IA mới trong [02-kien-truc-noi-dung-va-migrate.md](D:/projects/internal/bvyhct-nd/docs/02-kien-truc-noi-dung-va-migrate.md),
- các trang tĩnh cũ như `lien-he`, `loi-gioi-thieu`, `lich-su-hinh-thanh-va-phat-trien`.

## 5.5 ISR và cache

Nếu self-host một instance:

- có thể dùng cache filesystem mặc định của Next.js,
- phù hợp với website bệnh viện public cập nhật theo đợt.

Nếu triển khai nhiều instance:

- cần tính tới shared cache hoặc chiến lược rebuild/deploy rõ ràng,
- không nên để mỗi instance tự revalidate độc lập mà không có kiểm soát.

## 6. Kiến trúc source nên dùng để không ảnh hưởng lẫn nhau

Nguyên tắc quan trọng nhất:

- `docs` không phải source code runtime,
- `template` không phải app production,
- `crawl data` không phải content layer cuối cùng,
- `app mới` phải là lớp riêng.

## 6.1 Cấu trúc root đề xuất

```text
D:/projects/internal/bvyhct-nd
├─ benhvienyhoccotruyennd.com/   # raw crawl, giữ nguyên, không sửa tay
├─ docs/                         # tài liệu phân tích và quyết định
├─ template/                     # theme Medipro tham chiếu, không dùng làm app chạy thật
├─ apps/
│  └─ web/                       # Next.js app mới
├─ data/
│  └─ derived/                   # dữ liệu chuẩn hóa để app dùng
├─ scripts/
│  ├─ migrate/
│  └─ content/
└─ package.json                  # workspace scripts ở mức repo
```

## 6.2 Vì sao phải tách như vậy

### `benhvienyhoccotruyennd.com/`

Đây là `raw source of truth` từ site cũ.

Rule:

- không sửa tay dữ liệu ở đây,
- không để app đọc trực tiếp từ mọi file raw lung tung,
- chỉ dùng làm nguồn đầu vào cho pipeline chuẩn hóa.

### `docs/`

Đây là lớp quyết định sản phẩm.

Rule:

- không trộn code runtime vào `docs`,
- không để file generated từ build chui vào `docs`,
- chỉ giữ tài liệu con người đọc và duyệt.

### `template/`

Đây là lớp tham chiếu giao diện.

Rule:

- không biến `template/` thành app thật,
- không tiếp tục patch chồng vô hạn vào snapshot demo,
- chỉ lấy cấu trúc, pattern, spacing, motion và visual logic cần thiết.

### `apps/web/`

Đây mới là product thực sự sẽ deploy.

### `data/derived/`

Đây là lớp trung gian rất quan trọng.

Nó giúp:

- app mới không phụ thuộc vào raw crawl lộn xộn,
- rule migrate có nơi để chuẩn hóa,
- thay đổi source app không làm hỏng dữ liệu raw,
- thay đổi data pipeline không làm hỏng docs.

## 7. Source tree chi tiết cho Next.js app

Khuyến nghị:

```text
apps/web
├─ public/
│  ├─ icons/
│  ├─ motifs/
│  ├─ media/
│  └─ favicons/
├─ src/
│  ├─ app/
│  │  ├─ (site)/
│  │  │  ├─ layout.tsx
│  │  │  ├─ page.tsx
│  │  │  ├─ gioi-thieu/
│  │  │  ├─ chuyen-khoa/
│  │  │  ├─ tin-tuc/
│  │  │  │  ├─ page.tsx
│  │  │  │  └─ [slug]/page.tsx
│  │  │  ├─ thong-bao/
│  │  │  │  ├─ page.tsx
│  │  │  │  └─ [slug]/page.tsx
│  │  │  ├─ cong-khai/
│  │  │  ├─ thong-tin-thuoc/
│  │  │  ├─ thu-vien-anh/
│  │  │  └─ lien-he/
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  ├─ manifest.ts
│  │  ├─ not-found.tsx
│  │  └─ api/
│  │     └─ revalidate/
│  │        └─ route.ts
│  ├─ components/
│  │  ├─ layout/
│  │  ├─ sections/
│  │  ├─ cards/
│  │  └─ common/
│  ├─ features/
│  │  ├─ home/
│  │  ├─ posts/
│  │  ├─ categories/
│  │  ├─ pages/
│  │  └─ search/
│  ├─ lib/
│  │  ├─ content/
│  │  ├─ seo/
│  │  ├─ media/
│  │  ├─ routes/
│  │  └─ utils/
│  ├─ styles/
│  │  ├─ globals.css
│  │  ├─ tokens.css
│  │  └─ medipro-reference.css
│  └─ types/
├─ next.config.ts
├─ package.json
├─ tsconfig.json
└─ eslint.config.js
```

## 8. Cấu trúc dữ liệu dẫn xuất nên dùng

Khuyến nghị:

```text
data/derived
├─ site-config.json
├─ navigation.json
├─ homepage.json
├─ pages.json
├─ posts.json
├─ categories.json
├─ tags.json
├─ redirects.json
├─ media-manifest.json
└─ search-index.json
```

## 8.1 Vì sao không để app đọc thẳng `content-items.jsonl`

Vì `content-items.jsonl` là dữ liệu crawl chuẩn hóa ban đầu, chưa phải shape cuối để render.

App production cần shape rõ hơn:

- route nào dùng dữ liệu nào,
- taxonomy nào public,
- bài nào thuộc loại `tin tức`, `thông báo`, `công khai`, `thông tin thuốc`,
- ảnh nào được duyệt đưa vào app,
- redirect nào phải sinh.

## 9. Pipeline đề xuất

```text
raw crawl
-> classify
-> normalize
-> map IA mới
-> generate derived content
-> Next.js consumes derived content
```

## 9.1 Bước thực tế

1. đọc `imports/content-items.jsonl`
2. đọc `imports/media-items.jsonl`
3. phân loại lại theo rule ở tài liệu `02`
4. tạo bộ `JSON` dẫn xuất trong `data/derived`
5. copy hoặc chọn lọc media cần thiết vào `apps/web/public/media`
6. app Next.js chỉ đọc `data/derived`

## 10. Những gì không nên làm

1. không dựng app mới ngay trong `template/`
2. không để component runtime đọc trực tiếp từ `benhvienyhoccotruyennd.com/html/**`
3. không nhúng logic migrate vào component UI
4. không trộn CSS demo Medipro nguyên khối vào toàn bộ app production
5. không dùng client fetch cho metadata chính của bài viết
6. không bỏ redirect map ở giai đoạn launch

## 11. Phương án triển khai hiệu quả nhất

Khuyến nghị theo thứ tự:

### Giai đoạn A

Chốt source tree và scaffold `apps/web`

### Giai đoạn B

Dựng pipeline `data/derived`

### Giai đoạn C

Dựng route và SEO layer

### Giai đoạn D

Convert homepage và các listing page chính

### Giai đoạn E

Migrate bài viết và redirect

## 12. Chốt phương án đề xuất

Phương án tôi đề xuất là:

- dùng `Next.js App Router`,
- ưu tiên `SEO-first, server-first`,
- dùng `data/derived` làm lớp dữ liệu cho app,
- giữ `docs`, `template`, `benhvienyhoccotruyennd.com` là các lớp độc lập,
- không dựng CMS trước,
- không rewrite visual bằng framework CSS mới ở giai đoạn đầu,
- triển khai app mới trong `apps/web`.

Đây là phương án hiệu quả nhất hiện tại vì:

- tận dụng được toàn bộ tài liệu đã có,
- giảm rủi ro khi migrate,
- bảo toàn nguồn dữ liệu gốc,
- không để các lớp làm ảnh hưởng lẫn nhau,
- phù hợp với bài toán website bệnh viện cần SEO tốt và nội dung công khai rõ ràng.
