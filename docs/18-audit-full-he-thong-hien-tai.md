# Audit full he thong website hien tai

## 1. Pham vi audit

- App runtime: `apps/web`
- Lop du lieu: `data/derived`
- Docs/checklist: `docs`
- Muc tieu: xac nhan hien trang production-readiness thuc te cua website moi

## 2. Ket qua verify

Da verify lai truc tiep:

- `lint`: pass
- `typecheck`: pass
- `build`: pass
- `app-data-boundary`: pass

Artifact lien quan:

- `apps/web` build sinh du `302` route static/SSG
- `data/derived/_reports/app-data-boundary.json` dang o trang thai `pass`

## 3. Finding con mo

### 3.1 Muc cao

#### F1. `SiteToolsDock` dang hien nhu mot cong cu debug/theme switcher tren site that

Van de:

- Layout site dang mount `SiteToolsDock` tren moi page.
- Dock nay cho phep doi palette, doi font, scroll-top va mo panel thiet lap giao dien.
- Script trong component co ghi preferences vao `localStorage` va thay doi CSS variables runtime.

Ly do can xu ly:

- Day la cong cu QA/noi bo, khong phai thanh phan production-facing cua website benh vien.
- No lam screenshot va trang thai giao dien giua cac may khong con on dinh.
- Anh chup hien tai cua anh da cho thay panel nay dang lo ra tren giao dien that.

Tham chieu:

- [layout.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/app/(site)/layout.tsx#L14)
- [SiteToolsDock.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/components/site/SiteToolsDock.tsx#L105)
- [SiteToolsDock.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/components/site/SiteToolsDock.tsx#L259)

Huong xu ly:

- Dua `SiteToolsDock` ve che do dev-only hoac preview-only.
- Neu van can dung cho QA, gate bang env ro rang, khong mount trong production layout.

#### F2. Trang chi tiet `chuyen-khoa/phong-ban` van la shell va dang `noindex`

Van de:

- Hub `/chuyen-khoa` da co.
- Nhung detail route van tu nhan la `Trang shell`, noi dung moi la checklist toi thieu, metadata van `noindex`.

Ly do can xu ly:

- Homepage va menu dang dan nguoi dung vao nhom route nay.
- Day la khoang trong lon trong IA moi.
- Ve san pham, route ton tai nhung chua dat muc production content.

Tham chieu:

- [DepartmentRoutes.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/site/DepartmentRoutes.tsx#L36)
- [DepartmentRoutes.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/site/DepartmentRoutes.tsx#L74)
- [DepartmentRoutes.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/site/DepartmentRoutes.tsx#L95)

Huong xu ly:

- Chot content curated cho tung khoa/phong.
- Thay `PageHero + RichContentView shell` bang detail page that.
- Go `noindex` sau khi co content va QA xong.

### 3.2 Muc trung binh

#### F3. Homepage da du section chinh, nhung van chua data-driven dung muc

Van de:

- `CTA band` va `FAQ` hien da co that.
- Tuy nhien `homepage.json` moi duoc doc ro o phan hero.
- Nhieu section van dang hard-code content trong `HomePageCore.tsx`.

Ly do can xu ly:

- Lam giam vai tro cua `data/derived/homepage.json` la source-of-truth.
- Sau nay kho doi/noi dung hoa theo data.
- Docs/checklist cu dang danh gia homepage chua du section, trong khi code thuc te da thay doi.

Tham chieu:

- [HomePageCore.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/home/HomePageCore.tsx#L132)
- [HomePageCore.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/home/HomePageCore.tsx#L218)
- [HomePageCore.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/home/HomePageCore.tsx#L388)
- [HomePageCore.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/home/HomePageCore.tsx#L551)

Huong xu ly:

- Tiep tuc refactor homepage de map section theo `homepage.json`.
- Tach text curated, CTA, FAQ, process, treatment, guide cards ra khoi component code.

#### F4. Bo motif co truyen chua duoc dua vao app that

Van de:

- `visual-guidelines.json` va `homepage.json` da co khai bao motif.
- Nhung `public/motifs` hien van rong, chi co `.gitkeep`.
- Hieu ung va nhan dien `trong dong / lotus / am duong / herb pattern` chua ton tai o muc asset production.

Ly do can xu ly:

- Day la lop nhan dien quan trong nhat de tach khoi cam giac Medipro generic.
- Hien app da co token mau va icon line-art co ban, nhung chua co motif system that.

Tham chieu:

- [visual-guidelines.json](D:/projects/internal/bvyhct-nd/data/derived/visual-guidelines.json#L108)
- [homepage.json](D:/projects/internal/bvyhct-nd/data/derived/homepage.json#L22)
- [public/motifs/.gitkeep](D:/projects/internal/bvyhct-nd/apps/web/public/motifs/.gitkeep)

Huong xu ly:

- San xuat asset SVG/PNG cho motif system.
- Gan vao hero, about, process, faq, contact theo mapping da chot.

#### F5. Icon/manifest browser-level van dung asset placeholder, chua theo logo benh vien moi

Van de:

- Header/footer va JSON-LD da dung logo benh vien.
- Nhung metadata icons va manifest van tro ve `icon.svg`, `favicon.svg`, `apple-touch-icon.svg` placeholder.

Ly do can xu ly:

- Favicons, shortcut icon, PWA icon va browser surfaces van chua dong nhat voi nhan dien that.

Tham chieu:

- [metadata.ts](D:/projects/internal/bvyhct-nd/apps/web/src/lib/seo/metadata.ts#L70)
- [manifest.ts](D:/projects/internal/bvyhct-nd/apps/web/src/app/manifest.ts#L17)
- [public/icons/icon.svg](D:/projects/internal/bvyhct-nd/apps/web/public/icons/icon.svg)

Huong xu ly:

- Tao bo icon PNG/SVG tu logo benh vien that.
- Cap nhat `metadata.ts`, `manifest.ts` va `public/icons`.

#### F6. Page con van o muc generic template utility, chua dat muc polished page design

Van de:

- Nhieu route dang dung bo `PageHero + SummaryGrid + RichContentView`.
- Voi mat UX he thong, no on dinh va sach.
- Voi mat san pham benh vien, no van chua tao khac biet theo tung nhom route.

Tham chieu:

- [SitePageTemplates.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/site/SitePageTemplates.tsx#L44)

Huong xu ly:

- Uu tien nang cap `gioi-thieu`, `lien-he`, `chuyen-khoa`, `tin-tuc detail` theo tung motif/page grammar rieng.

### 3.3 Muc thap

#### F7. Structured data organization van o muc toi thieu

Van de:

- `address` trong JSON-LD van la string.
- Chua tach `PostalAddress`, `ContactPoint` ro rang.

Tham chieu:

- [json-ld.ts](D:/projects/internal/bvyhct-nd/apps/web/src/lib/seo/json-ld.ts#L48)

Huong xu ly:

- Nang cap schema cho organization.

#### F8. Docs/checklist dang lech so voi code hien tai

Van de:

- Checklist van bao `runtime doc data/derived` chua xac nhan, nhung code va report da pass.
- Checklist van bao homepage chua co `CTA band` va `FAQ`, nhung code da co.
- Checklist van bao `lint` con warning, nhung hien tai `lint` da pass.
- Audit cu ve motion/hieu ung da loi thoi mot phan vi scroll reveal da duoc trien khai that.

Tham chieu:

- [10-checklist-hoan-thanh-du-an.md](D:/projects/internal/bvyhct-nd/docs/10-checklist-hoan-thanh-du-an.md)
- [app-data-boundary.json](D:/projects/internal/bvyhct-nd/data/derived/_reports/app-data-boundary.json)
- [HomePageCore.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/home/HomePageCore.tsx#L388)
- [ScrollRevealInit.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/components/common/ScrollRevealInit.tsx#L5)

Huong xu ly:

- Audit lai docs `10`, `15`, `17`.
- Tach ro issue da dong va issue con mo.

## 4. Nhung diem da pass that

- App runtime dang doc `data/derived`, khong doc raw crawl truc tiep.
- `lint`, `typecheck`, `build` deu pass.
- `CTA band`, `FAQ`, `scroll reveal`, `prefers-reduced-motion` da ton tai that.
- `content-migration` da co sanitize script/style, strip unsafe attributes va rewrite upload/internal links.
- Header/footer/JSON-LD da chuyen sang logo benh vien that.

## 5. Ket luan tong

He thong hien tai khong con loi build-level hay boundary-level dang chan du an.

Nhung van con 2 nhom viec can xu ly truoc khi coi la production-ready that:

1. Loai bo cong cu noi bo khoi giao dien production:
   - `SiteToolsDock`

2. Dong cac khoang trong san pham:
   - `Department detail shell`
   - motif/asset co truyen
   - favicon/manifest/icon browser-level
   - homepage data-driven hoan chinh
   - page con polished hon

Neu uu tien theo thu tu thuc dung:

1. Tat `SiteToolsDock` khoi production
2. Hoan thien `chuyen-khoa/phong-ban`
3. Dong bo icon/logo browser-level
4. Dua motif system vao app
5. Cap nhat docs/checklist cho khop code hien tai
