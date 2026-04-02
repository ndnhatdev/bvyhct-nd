# Audit task 2.7 - Dung giao dien cot loi

## Ket luan

Task `2.7` hien tai o trang thai `partial pass`.

- Phan layout nen, route chinh va homepage core da co that.
- `typecheck` pass, `next build` pass.
- Checklist dang tick som `2` muc: homepage theo outline `14` section, va trang `chuyen khoa/phong ban`.

## Nhung gi da dat

- Header va footer da duoc gan vao [layout.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/app/(site)/layout.tsx).
- Homepage da co cac khoi UI that trong [HomePageCore.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/home/HomePageCore.tsx):
  - Hero
  - Tien ich nhanh
  - Gioi thieu ngan + lich su
  - Moc son - phan thuong cao quy
  - Phuong phap dieu tri YHCT noi bat
  - Chuyen khoa & phong ban
  - Quy trinh kham chua benh
  - Huong dan nguoi benh / danh muc gia
  - Thong tin thuoc / canh bao thuoc
  - Tin moi / thong bao / cong khai / thong tin thuoc
  - Thu vien anh hoat dong
  - Lien he - ho tro
- Nhom route `gioi-thieu`, `lien-he`, `tin-tuc`, `thong-bao`, `cong-khai`, `thong-tin-thuoc`, `thu-vien-anh` deu render duoc.
- Hub `chuyen-khoa` da co route va danh sach don vi.

## Van de can chot lai

### 1. Homepage chua dat dung claim `14` section

Outline chuan trong [11-mo-rong-outline-section-homepage.md](D:/projects/internal/bvyhct-nd/docs/11-mo-rong-outline-section-homepage.md) va [homepage.json](D:/projects/internal/bvyhct-nd/data/derived/homepage.json) da chot `14` section, trong do co:

- `cta-band`
- `faq`

Nhung [HomePageCore.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/home/HomePageCore.tsx) hien chi moi render `12` section distinct. Hai block tren chua xuat hien thanh section rieng.

Tac dong:

- Muc checklist `Dung homepage theo mapping moi va outline mo rong 14 section` chua the tick pass that.
- Homepage dang dung huong, nhung chua khop outline cuoi.

### 2. Homepage chua doc mapping moi dung nghia

Du lieu outline da duoc chot trong [homepage.json](D:/projects/internal/bvyhct-nd/data/derived/homepage.json), nhung implementation hien tai moi chi dung `homepage.sections` cho hero.

Phan lon khoi homepage van dang hard-code trong [HomePageCore.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/home/HomePageCore.tsx):

- `treatmentMethods`
- `processSteps`
- `guideCards`
- `quickAccessBlueprint`
- `featuredNewsColumns`

Tac dong:

- Claim `theo mapping moi` hien tai dung o muc dinh huong, chua dung o muc implementation that.
- Sau nay de lech docs va UI neu doi outline.

### 3. `Chuyen khoa / phong ban` moi dat muc route foundation

[DepartmentRoutes.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/site/DepartmentRoutes.tsx) cho thay:

- hub `/chuyen-khoa` la page that,
- nhung detail `/chuyen-khoa/[slug]` van la `shell`,
- metadata detail dang `noindex`,
- copy trong page cung ghi ro se hoan thien sau.

Tac dong:

- Muc checklist `Dung trang chuyen khoa/phong ban` dang tick som neu hieu la da co detail page production.
- Hien tai chi nen coi la `hub + shell foundation`.

### 4. Nhom page con dang dung UI generic rat nhieu

[SitePageTemplates.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/site/SitePageTemplates.tsx) va [SectionCard.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/components/common/SectionCard.tsx) hien dang la shell dung chung cho nhieu route:

- `PageHero`
- `SummaryGrid`
- `RichContentView`
- `SectionCard`

Tac dong:

- Day la baseline tot cho task `2.7`.
- Nhung o muc UI production, cac hub/listing/detail van giong nhau qua nhieu, chua co do sau thi giac nhu homepage.

### 5. Quality gate chua sach hoan toan

Ket qua verify hien tai:

- `npm run typecheck -w @bvyhct-nd/web`: pass
- `npm run build -w @bvyhct-nd/web`: pass
- `npm run lint -w @bvyhct-nd/web`: fail do `1` warning chua don trong `apps/web/src/lib/content/derived-loaders.ts`

Tac dong:

- Khong block route build.
- Nhung chua the coi task `2.7` la sach o muc hygiene.

## Trang thai tung muc trong 2.7

- `Dung header`: pass
- `Dung footer`: pass
- `Dung homepage theo mapping moi va outline mo rong 14 section`: partial
- `Dung section Moc son - phan thuong cao quy`: pass
- `Dung section Phuong phap dieu tri YHCT noi bat`: pass
- `Dung section Huong dan nguoi benh / danh muc gia`: pass
- `Dung section Thong tin thuoc / canh bao thuoc`: pass
- `Dung section Thu vien anh hoat dong`: pass
- `Dung trang gioi thieu`: pass
- `Dung listing tin tuc`: pass
- `Dung listing thong bao`: pass
- `Dung listing cong khai`: pass
- `Dung listing thong tin thuoc`: pass
- `Dung listing thu vien anh`: pass
- `Dung trang lien he`: pass
- `Dung trang chuyen khoa/phong ban`: partial

## Huong xu ly de chot sach 2.7

### Uu tien 1

- Tach rieng section `CTA dang ky kham / lien he nhanh` tren homepage.
- Bo sung section `FAQ / giai dap nhanh` tren homepage.
- Sau khi bo sung xong moi tick lai claim `14` section.

### Uu tien 2

- Refactor [HomePageCore.tsx](D:/projects/internal/bvyhct-nd/apps/web/src/features/home/HomePageCore.tsx) de doc `homepage.json` nhieu hon, khong chi hero.
- Giu curated copy khi can, nhung binding phai bam theo `section id`, `purpose`, `targets`, `primaryActions`.

### Uu tien 3

- Giu hub `chuyen-khoa` nhu hien tai.
- Chuyen detail page tu shell/noindex sang detail production sau khi co content curated va migrate that.

### Uu tien 4

- Uu tien nang cap UI rieng cho:
  - `gioi-thieu`
  - `chuyen-khoa`
  - `lien-he`
  - nhom hub noi dung chinh
- Muc tieu la giam su lap lai cua `PageHero + SummaryGrid + RichContentView`.

### Uu tien 5

- Don warning eslint con lai de khoi phuc quality gate `lint`.

## Chot lai

Task `2.7` khong sai huong. Nen tang, route, va homepage core da duoc dung that.

Van de chinh khong nam o cho "chua co UI", ma o cho:

- checklist dang tick dep hon hien trang,
- homepage chua du `14` section that,
- `chuyen-khoa` moi dat muc foundation,
- page con chua du polish de coi la production-complete.
