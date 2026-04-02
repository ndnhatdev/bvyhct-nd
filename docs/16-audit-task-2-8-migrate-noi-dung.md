# Audit task 2.8 - Migrate noi dung

## Ket luan

Task `2.8` hien tai co the chot la `pass`.

- Coverage data layer van giu du `278 / 278` content items.
- Runtime migration dang duoc su dung that tren route detail.
- Attachment coverage da sach.
- Audit link noi bo sau migrate da co report va khong con item unmapped.
- Page demo cu da duoc danh dau de loai khoi runtime page authoritative.

## Ket qua sau khi trien khai

### 1. Coverage content van du

Tu [posts.json](D:/projects/internal/bvyhct-nd/data/derived/posts.json) va [pages.json](D:/projects/internal/bvyhct-nd/data/derived/pages.json):

- `271` post
- `7` legacy page trong data layer
- tong cong `278` item, khop voi tong so content da crawl va xac minh

### 2. Runtime migration van duoc noi vao app

- Detail post dang di qua `migrateRichContent` trong [PostHubRoutes.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/site/PostHubRoutes.tsx#L114)
- `lien-he` dang di qua `migrateRichContent` trong [lien-he/page.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/app/(site)/lien-he/page.tsx#L27)
- Intro detail cung di qua `migrateRichContent` trong [IntroRoutes.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/site/IntroRoutes.tsx#L79)

### 3. Attachment coverage da du

Report moi tai [content-migrate-audit.json](D:/projects/internal/bvyhct-nd/data/derived/_reports/content-migrate-audit.json#L1) cho thay:

- `285` upload URL xuat hien trong noi dung
- `285` upload URL co trong `media-manifest`
- `0` item bi thieu

Hai PDF truoc day bi thieu da duoc dua vao [media-manifest.json](D:/projects/internal/bvyhct-nd/data/derived/media-manifest.json) va da co file local trong:

- `benhvienyhoccotruyennd.com/assets/wp-content/uploads/2024/07/21-TM-bao-gia-binh-chua-chay-cho-bv_0001.pdf`
- `benhvienyhoccotruyennd.com/assets/wp-content/uploads/2021/04/Cong-khai-mua-sam-nam-2021-2.pdf`

### 4. Audit link noi bo sau migrate da co artifact

Report [content-migrate-audit.json](D:/projects/internal/bvyhct-nd/data/derived/_reports/content-migrate-audit.json#L25) hien ghi:

- `330` anchor da duoc audit
- `15` internal link duoc resolve
- `0` internal link unmapped
- `7` share/disposable link duoc bo qua dung rule

### 5. Page demo cu da duoc danh dau va loai khoi runtime

[pages.json](D:/projects/internal/bvyhct-nd/data/derived/pages.json#L140) hien danh dau:

- `Mega Shop` -> `legacy-demo-ignore`
- `Blog` -> `legacy-demo-ignore`

Va [derived-loaders.ts](D:/projects/internal/bvyhct-nd/apps/web/src/lib/content/derived-loaders.ts#L128) da loc nhung page nay khoi `getAllLegacyPages()`, nen app runtime khong con coi chung la static page production.

### 6. Redirect va route van on dinh

[next.config.ts](D:/projects/internal/bvyhct-nd/apps/web/next.config.ts#L30) van nap redirect tu [redirects.json](D:/projects/internal/bvyhct-nd/data/derived/redirects.json).

Generator moi sinh `284` redirect rules.

## Goc sua ky thuat

Phan chinh da duoc sua trong [generate-derived-data.py](D:/projects/internal/bvyhct-nd/scripts/content/generate-derived-data.py):

- enrich `media-manifest` bang asset download manifest cho upload URL chi xuat hien trong HTML
- danh dau page demo cu bang status `legacy-demo-ignore`
- sinh report `data/derived/_reports/content-migrate-audit.json`

## Verify

Da xac minh lai sau khi sinh data moi:

- `python scripts/content/generate-derived-data.py`: pass
- `npm run lint -w @bvyhct-nd/web`: pass
- `npm run build -w @bvyhct-nd/web`: pass

## Trang thai tung muc trong 2.8

- `Migrate bai viet tin tuc`: pass
- `Migrate bai viet thong bao`: pass
- `Migrate bai viet cong khai`: pass
- `Migrate bai viet thong tin thuoc`: pass
- `Migrate trang tinh`: pass
- `Migrate thu vien anh`: pass
- `Migrate file dinh kem public can giu`: pass
- `Kiem tra cac link noi bo sau migrate`: pass

## Chot lai

Task `2.8` da duoc dong lai o muc implementation.

Phan con lai cua du an sau `2.8` khong con la migrate coverage nua, ma la:

- polish UI route/page
- QA thu cong
- redirect spot-check
- visual/content review production
