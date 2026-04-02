# Audit task 2.6 - SEO layer

## 1. Kết luận nhanh

Task `2.6` hiện tại **đã hoàn thành phần SEO foundation chính** và có thể coi là **pass** theo checklist hiện hành.

Những hạng mục cốt lõi đều đã có thật:

- metadata chung ở root layout,
- `generateMetadata` cho route hub và route detail,
- `sitemap.ts`,
- `robots.ts`,
- `manifest.ts`,
- canonical rule,
- Open Graph metadata,
- JSON-LD cho organization,
- JSON-LD cho article,
- breadcrumb JSON-LD,
- redirect map nạp từ `data/derived/redirects.json`.

Tôi cũng đã chạy lại:

- `npm run lint -w @bvyhct-nd/web`
- `npm run typecheck -w @bvyhct-nd/web`
- `npm run build -w @bvyhct-nd/web`

và build pass với metadata routes `robots.txt`, `sitemap.xml`, `manifest.webmanifest` cùng toàn bộ nhóm route nội dung đang có.

Tuy nhiên, phần SEO này vẫn còn **5 điểm cần hardening** trước khi coi là sạch cho staging/production.

## 2. Những gì đã làm đúng

### 2.1 Root metadata và organization schema đã có

- Root metadata được build ở [apps/web/src/app/layout.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/app/layout.tsx#L10)
- Metadata builder chung nằm ở [apps/web/src/lib/seo/metadata.ts](D:/projects/internal/bvyhct-nd/apps/web/src/lib/seo/metadata.ts#L32)
- Organization JSON-LD được render ở [apps/web/src/app/layout.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/app/layout.tsx#L21)
- JSON-LD helper nằm ở [apps/web/src/lib/seo/json-ld.ts](D:/projects/internal/bvyhct-nd/apps/web/src/lib/seo/json-ld.ts#L48)

### 2.2 Route-level metadata đã phủ khá đầy

Các nhóm route đều đã có `generateMetadata`, ví dụ:

- homepage ở [apps/web/src/app/(site)/page.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/app/(site)/page.tsx#L6)
- hub `chuyen-khoa` ở [apps/web/src/app/(site)/chuyen-khoa/page.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/app/(site)/chuyen-khoa/page.tsx#L7)
- detail `chuyen-khoa/[slug]` ở [apps/web/src/app/(site)/chuyen-khoa/[slug]/page.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/app/(site)/chuyen-khoa/[slug]/page.tsx#L12)
- hub `tin-tuc` ở [apps/web/src/app/(site)/tin-tuc/page.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/app/(site)/tin-tuc/page.tsx#L5)
- detail `tin-tuc/[slug]` ở [apps/web/src/app/(site)/tin-tuc/[slug]/page.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/app/(site)/tin-tuc/[slug]/page.tsx#L13)
- page `lien-he` ở [apps/web/src/app/(site)/lien-he/page.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/app/(site)/lien-he/page.tsx#L13)

### 2.3 Sitemap, robots, manifest và redirect map đều có thật

- sitemap ở [apps/web/src/app/sitemap.ts](D:/projects/internal/bvyhct-nd/apps/web/src/app/sitemap.ts#L5)
- robots ở [apps/web/src/app/robots.ts](D:/projects/internal/bvyhct-nd/apps/web/src/app/robots.ts#L5)
- manifest ở [apps/web/src/app/manifest.ts](D:/projects/internal/bvyhct-nd/apps/web/src/app/manifest.ts#L5)
- redirect map được nạp trong [apps/web/next.config.ts](D:/projects/internal/bvyhct-nd/apps/web/next.config.ts#L18)

### 2.4 Breadcrumb và article schema đã được nối vào route runtime

- Breadcrumb cho contact ở [apps/web/src/app/(site)/lien-he/page.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/app/(site)/lien-he/page.tsx#L33)
- Breadcrumb và article schema cho intro detail ở [apps/web/src/features/site/IntroRoutes.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/site/IntroRoutes.tsx#L86)
- Breadcrumb và article schema cho post detail ở [apps/web/src/features/site/PostHubRoutes.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/site/PostHubRoutes.tsx#L126)

## 3. Những điểm còn vấn đề

### 3.1 Mức cao: `SEO_NOINDEX` mới chặn ở `robots.txt`, chưa chặn ở metadata

Hiện tại `SEO_NOINDEX` chỉ được đọc trong [apps/web/src/app/robots.ts](D:/projects/internal/bvyhct-nd/apps/web/src/app/robots.ts#L8).

Trong khi đó:

- root metadata vẫn trả `robots.index: true` ở [apps/web/src/lib/seo/metadata.ts](D:/projects/internal/bvyhct-nd/apps/web/src/lib/seo/metadata.ts#L64)
- page metadata vẫn mặc định `index: !noindex`, nhưng `noindex` này chỉ do từng route truyền vào, không gắn với env staging ở [apps/web/src/lib/seo/metadata.ts](D:/projects/internal/bvyhct-nd/apps/web/src/lib/seo/metadata.ts#L100)

Rủi ro:

- staging/preview có thể vẫn sinh canonical và metadata indexable,
- nếu chỉ `Disallow: /` trong `robots.txt`, bot có thể vẫn index URL nếu phát hiện từ nguồn khác mà không đọc được `noindex` meta.

Hướng xử lý:

1. Tạo helper `isSeoNoindexEnv()`.
2. Dùng helper này ở cả `buildRootMetadata()` và `buildPageMetadata()`.
3. Nếu cần chắc hơn, thêm `X-Robots-Tag: noindex, nofollow` ở middleware hoặc header config cho non-production.

### 3.2 Mức cao: `baseUrl` đang cố định theo `data/derived/site-config.json`

Hiện tại các thành phần sau đều dùng thẳng `siteConfig.site.baseUrl`:

- `metadataBase` ở [apps/web/src/lib/seo/metadata.ts](D:/projects/internal/bvyhct-nd/apps/web/src/lib/seo/metadata.ts#L39)
- `sitemap` ở [apps/web/src/app/sitemap.ts](D:/projects/internal/bvyhct-nd/apps/web/src/app/sitemap.ts#L12)
- `robots` ở [apps/web/src/app/robots.ts](D:/projects/internal/bvyhct-nd/apps/web/src/app/robots.ts#L7)
- organization/breadcrumb/article JSON-LD ở [apps/web/src/lib/seo/json-ld.ts](D:/projects/internal/bvyhct-nd/apps/web/src/lib/seo/json-ld.ts#L18)

Rủi ro:

- build staging/local vẫn có canonical, sitemap, JSON-LD trỏ về production domain `https://benhvienyhoccotruyennd.com`
- dễ gây sai canonical trong môi trường preview/staging

Hướng xử lý:

1. Tạo `resolveSiteUrl()` ưu tiên env như `NEXT_PUBLIC_SITE_URL` hoặc `SITE_URL`.
2. Chỉ fallback về `siteConfig.site.baseUrl` nếu env trống.
3. Dùng `resolveSiteUrl()` thống nhất cho metadata, sitemap, robots, manifest và JSON-LD.

### 3.3 Mức trung bình: Organization schema còn mỏng

`buildOrganizationJsonLd()` hiện đang để:

- `address` là string thẳng ở [apps/web/src/lib/seo/json-ld.ts](D:/projects/internal/bvyhct-nd/apps/web/src/lib/seo/json-ld.ts#L55)
- `sameAs` chỉ lấy website ở [apps/web/src/lib/seo/json-ld.ts](D:/projects/internal/bvyhct-nd/apps/web/src/lib/seo/json-ld.ts#L58)

Điều này không làm schema sai hoàn toàn, nhưng chưa tối ưu.

Hướng xử lý:

1. Đổi `address` sang object `PostalAddress`.
2. Tách thêm `ContactPoint` nếu muốn rõ hotline/hỗ trợ.
3. Chỉ dùng `sameAs` cho social/profile canonical, không dùng lại chính website nếu không cần.

### 3.4 Mức trung bình: manifest/icon đang thiên về SVG, chưa tốt cho PWA/mobile

Hiện metadata icons và manifest đều trỏ vào SVG:

- icons metadata ở [apps/web/src/lib/seo/metadata.ts](D:/projects/internal/bvyhct-nd/apps/web/src/lib/seo/metadata.ts#L68)
- manifest icons ở [apps/web/src/app/manifest.ts](D:/projects/internal/bvyhct-nd/apps/web/src/app/manifest.ts#L17)

Rủi ro:

- một số thiết bị hoặc context PWA/mobile, nhất là apple touch icon, hoạt động tốt hơn với PNG raster có size rõ ràng

Hướng xử lý:

1. Bổ sung ít nhất các file `180x180`, `192x192`, `512x512` dạng PNG.
2. Giữ SVG làm fallback nếu muốn.
3. Cập nhật lại `manifest.ts` và metadata icons theo bộ icon mới.

### 3.5 Mức thấp: đang dùng `Article` khá rộng cho nhiều loại content

`buildArticleJsonLd()` đang cố định `@type: 'Article'` ở [apps/web/src/lib/seo/json-ld.ts](D:/projects/internal/bvyhct-nd/apps/web/src/lib/seo/json-ld.ts#L76).

Điều này chấp nhận được cho baseline, nhưng về chất lượng:

- `Tin tức` có thể dùng `NewsArticle`
- một số trang giới thiệu có thể hợp hơn với `WebPage`
- gallery thì hiện đã tránh render article JSON-LD, đây là đúng

Hướng xử lý:

1. Cho phép truyền `schemaType` theo route/content type.
2. Map `Post` hoặc `Notice` sang `NewsArticle` nếu phù hợp.
3. Map page giới thiệu sang `WebPage` hoặc giữ `Article` nếu muốn đơn giản.

## 4. Đánh giá theo checklist

- `Tạo metadata chung cho site`: pass
- `Tạo generateMetadata cho route động`: pass
- `Tạo sitemap.ts`: pass
- `Tạo robots.ts`: pass
- `Tạo manifest.ts`: pass
- `Tạo canonical rule`: pass
- `Tạo Open Graph metadata`: pass
- `Tạo JSON-LD cho organization`: pass
- `Tạo JSON-LD cho article`: pass
- `Tạo breadcrumb metadata`: pass
- `Nạp redirect map từ data/derived/redirects.json`: pass

Kết luận:

- nếu xét theo checklist `2.6`: **pass**
- nếu xét theo readiness cho staging/production: **cần thêm một vòng hardening**

## 5. Thứ tự xử lý nên làm tiếp

1. Bổ sung env-aware `siteUrl` và env-aware `noindex`.
2. Nâng cấp organization schema.
3. Bổ sung icon PNG cho manifest/apple-touch/favicon.
4. Rà lại schema type theo từng nhóm nội dung.

## 6. Chốt cuối

SEO layer hiện tại **không còn là scaffold giả**. Nó đã chạy thật, build thật, phủ route thật và dùng dữ liệu thật.

Điểm cần làm thêm không phải để “có SEO”, mà để SEO layer đủ sạch khi bước sang:

- staging,
- preview,
- production hardening,
- submit sitemap và launch domain chính thức.
