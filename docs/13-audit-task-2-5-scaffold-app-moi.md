# Audit task 2.5 - Scaffold app mới

## 1. Kết luận nhanh

Task `2.5` hiện tại **đã đúng ở mức scaffold baseline** và có thể coi là **pass có điều kiện**.

Những phần cốt lõi của một app Next.js mới đã có thật:

- có `apps/web`,
- có `Next.js App Router + TypeScript`,
- có `lint`, `typecheck`, `build` chạy thành công,
- có các thư mục nền `src/app`, `src/components`, `src/features`, `src/lib`, `src/styles`, `public/*`.

Tuy nhiên, `2.5` **chưa sạch hoàn toàn để chốt xong tuyệt đối** vì còn 4 điểm:

- `src/lib/content` mới là scaffold thư mục, chưa có content loader thật,
- `src/lib/seo` mới là scaffold thư mục, chưa có SEO helper thật,
- `format` đã có baseline ở workspace root nhưng phạm vi đang quét cả raw crawl và file tham chiếu,
- worktree local đang có build artifact `.next` và `tsconfig.tsbuildinfo`, nhưng `.gitignore` chưa khóa các file này.

## 2. Evidence đã kiểm tra

### 2.1 App scaffold tồn tại

- package app tồn tại ở [apps/web/package.json](D:/projects/internal/bvyhct-nd/apps/web/package.json#L2)
- app dùng `next`, `react`, `react-dom` ở [apps/web/package.json](D:/projects/internal/bvyhct-nd/apps/web/package.json#L12)
- script `dev`, `build`, `start`, `lint`, `typecheck` đã có ở [apps/web/package.json](D:/projects/internal/bvyhct-nd/apps/web/package.json#L5)

### 2.2 Next.js App Router + TypeScript đã khởi tạo đúng

- root layout đã có ở [apps/web/src/app/layout.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/app/layout.tsx#L1)
- route homepage đã có ở [apps/web/src/app/(site)/page.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/app/(site)/page.tsx#L1)
- TypeScript strict mode và alias `@/*` đã có ở [apps/web/tsconfig.json](D:/projects/internal/bvyhct-nd/apps/web/tsconfig.json#L2)
- `reactStrictMode` đã bật ở [apps/web/next.config.ts](D:/projects/internal/bvyhct-nd/apps/web/next.config.ts#L3)

### 2.3 Thư mục source tree đã được tạo

- `src/components` đã có component nền ở [apps/web/src/components/common/SectionCard.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/components/common/SectionCard.tsx#L1)
- `src/features` đã có feature baseline ở [apps/web/src/features/home/ScaffoldOverview.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/home/ScaffoldOverview.tsx#L1)
- `src/styles` đã có `globals.css` và token import ở [apps/web/src/styles/globals.css](D:/projects/internal/bvyhct-nd/apps/web/src/styles/globals.css#L1)
- `src/lib/content` mới có mô tả scaffold ở [apps/web/src/lib/content/README.md](D:/projects/internal/bvyhct-nd/apps/web/src/lib/content/README.md#L1)
- `src/lib/seo` mới có mô tả scaffold ở [apps/web/src/lib/seo/README.md](D:/projects/internal/bvyhct-nd/apps/web/src/lib/seo/README.md#L1)
- `public/media`, `public/icons`, `public/motifs` đã tồn tại nhưng mới ở mức placeholder `.gitkeep`

### 2.4 Kiểm tra thực thi

Các lệnh sau đã chạy pass:

- `npm run lint -w @bvyhct-nd/web`
- `npm run typecheck -w @bvyhct-nd/web`
- `npm run build -w @bvyhct-nd/web`

Điều này xác nhận scaffold hiện tại **không chỉ có file**, mà còn build được ở trạng thái tối thiểu.

## 3. Những điểm chưa đạt hoặc chưa sạch

### 3.1 `src/lib/content` và `src/lib/seo` mới dừng ở placeholder

Đây là chỗ dễ bị hiểu nhầm nhất.

- [apps/web/src/lib/content/README.md](D:/projects/internal/bvyhct-nd/apps/web/src/lib/content/README.md#L3) chỉ mô tả thư mục dành cho content loaders
- [apps/web/src/lib/seo/README.md](D:/projects/internal/bvyhct-nd/apps/web/src/lib/seo/README.md#L3) chỉ mô tả thư mục dành cho metadata/JSON-LD helpers

Kết luận:

- nếu hiểu `2.5` là “đã scaffold thư mục”, thì đạt
- nếu hiểu `2.5` là “đã có helper/runtime dùng được”, thì chưa đạt

### 3.2 `format` có baseline nhưng acceptance chưa sạch

Workspace root đã có Prettier script ở [package.json](D:/projects/internal/bvyhct-nd/package.json#L8) và ignore baseline ở [.prettierignore](D:/projects/internal/bvyhct-nd/.prettierignore#L1).

Nhưng `npm run format:check` hiện **fail**, vì đang quét cả raw crawl HTML trong `benhvienyhoccotruyennd.com/` và nhiều file tham chiếu không nên dùng làm scope format chung.

Kết luận:

- format tool: có
- format acceptance cho repo: chưa sạch

### 3.3 Build artifacts local chưa được khóa bằng `.gitignore`

Hiện worktree có các output local trong `apps/web/.next` và `apps/web/tsconfig.tsbuildinfo`, nhưng [.gitignore](D:/projects/internal/bvyhct-nd/.gitignore#L1) chưa có rule để chặn các file này.

Đây không làm app fail, nhưng là điểm hygiene chưa hoàn tất cho scaffold.

### 3.4 Homepage và route con mới là khung

Homepage hiện vẫn render component mô tả scaffold ở [apps/web/src/app/(site)/page.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/app/(site)/page.tsx#L1) và [apps/web/src/features/home/ScaffoldOverview.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/home/ScaffoldOverview.tsx#L11).

Đây **không phải lỗi của 2.5**. Phần này thuộc `2.6` và `2.7`.

## 4. Đánh giá từng hạng mục checklist

- `Tạo apps/web`: pass
- `Khởi tạo Next.js App Router + TypeScript`: pass
- `Thiết lập linting và format`: pass ở mức baseline, chưa pass ở mức repo hygiene hoàn chỉnh
- `Thiết lập src/app`: pass
- `Thiết lập src/components`: pass
- `Thiết lập src/features`: pass
- `Thiết lập src/lib/content`: pass ở mức scaffold, chưa có runtime thật
- `Thiết lập src/lib/seo`: pass ở mức scaffold, chưa có runtime thật
- `Thiết lập src/styles`: pass
- `Thiết lập public/media, public/icons, public/motifs`: pass ở mức scaffold placeholder

## 5. Cần triển khai tiếp thế nào

### 5.1 Nên làm ngay để khóa sạch `2.5`

1. Thêm ignore cho `.next/` và `*.tsbuildinfo` trong `.gitignore`.
2. Chốt phạm vi `format`:
   - hoặc chỉ format `apps/web`, `docs`, `scripts`,
   - hoặc mở rộng `.prettierignore` để bỏ raw crawl và template/reference không cần format chung.
3. Giữ rõ ranh giới:
   - `2.5` chỉ cần scaffold,
   - `2.6` mới triển khai helper SEO,
   - `2.7` mới dựng UI thật,
   - `2.3` mới xác nhận runtime content đọc từ `data/derived`.

### 5.2 Việc nên chuyển sang bước sau, không ép vào `2.5`

1. Viết content loader thật trong `src/lib/content`.
2. Viết metadata builder, sitemap helpers, JSON-LD helpers trong `src/lib/seo`.
3. Thay `ScaffoldOverview` bằng homepage thật `14` section.
4. Nạp asset thật vào `public/media`, `public/icons`, `public/motifs`.

## 6. Chốt cuối

Nếu chấm theo logic checklist thực thi:

- `2.5` **đã hoàn thành phần scaffold chính**
- `2.5` **chưa hoàn thành phần hygiene và readiness**

Nói ngắn gọn: **khung app mới đã đúng**, nhưng cần thêm một vòng dọn `format + ignore + placeholder wording` để coi là sạch và bàn giao được cho bước build tiếp theo.
