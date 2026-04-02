# Doi chieu hieu ung va hinh anh Medipro vs build hien tai

## 1. Pham vi doi chieu

- Template tham chieu: `https://demo.awaikenthemes.com/theme-medipro/`
- HTML/CSS/JS tham chieu local: `template/site-home.html`, `template/medipro-style.css`, `template/medipro-function.js`, `template/medipro-css-variable.css`
- App dang build: `apps/web/src/features/home/HomePageCore.tsx`, `apps/web/src/styles/globals.css`, `apps/web/src/styles/tokens.css`, `apps/web/src/components/common/FeatureIcon.tsx`

## 2. Ket luan nhanh

Build hien tai chua du ve mat effect neu doi chieu voi Medipro demo.

Trang dang co:

- khung layout homepage da dung huong,
- hover co ban cho card,
- sticky header,
- palette mau da doi sang huong YHCT,
- icon line-art co ban cho `acupuncture`, `herb`, `massage`, `rehab`.

Trang chua co:

- preloader,
- magic cursor,
- scroll reveal theo section/image/heading,
- button animation giong Medipro,
- service-card hover overlay dang "slide fill",
- image zoom + shine cho block news/gallery theo nhom,
- motif co truyen thanh pham de nhan brand.

Ket luan tong:

- layout grammar: dat muc tham chieu kha on,
- interaction grammar: con thieu ro,
- visual brand YHCT: moi o muc token va brief, chua o muc asset that.

## 3. Doi chieu theo nhom

### 3.1 Scroll va motion

Medipro dang co:

- preloader fade out khi page load,
- image reveal bang `gsap + ScrollTrigger`,
- heading reveal bang `SplitText`,
- nhieu block `fadeInUp` gan voi Elementor,
- popup video va cac lop motion phu tro.

Build hien tai dang co:

- sticky header,
- dropdown desktop co transition nhe,
- mobile menu mo dong co ban,
- hover transition nhe tren card.

Build hien tai chua co:

- `IntersectionObserver` hoac `gsap` cho section reveal,
- reveal rieng cho hero image, about image, section heading,
- stagger reveal cho card grid,
- reduced-motion strategy.

Danh gia:

- so voi Medipro: chua du,
- so voi website benh vien production: nen bo `magic cursor`, co the bo `preloader`,
- nhung bat buoc nen them: scroll reveal co kiem soat, heading reveal nhe, image reveal nhe.

### 3.2 Hover card va image

Medipro dang co:

- services card co lop mau accent truot tu duoi len,
- blog image co shine sweep + zoom,
- testimonial avatar co shine,
- nhieu card duoc phan biet hover theo tung loai section.

Build hien tai dang co:

- card `quick-access`, `feature-panel`, `gallery-card`, `news-list-item` deu hover `translateY(-3px)` + doi mau border,
- card co lop shine sweep `::after`,
- effect hien tai dong deu, sach, phang.

Van de:

- cung mot cong thuc hover dang ap dung cho qua nhieu loai card,
- services / milestones / departments / guide / drug-info chua co hover "section-specific",
- image gallery/news chua co zoom rieng nhu Medipro,
- hover chua tao duoc cam giac "co lop" va "co nhan" nhu template.

Ket luan:

- da co nen tang hover,
- chua dat do phong phu cua template,
- can tach hover theo nhom component, khong dung 1 cong thuc cho toan homepage.

### 3.3 Button style

Medipro dang co:

- button dang pill,
- outline accent,
- icon mui ten/phu kien nam o ben phai,
- overlay fill truot vao khi hover.

Build hien tai dang co:

- button phang,
- doi nen khi hover,
- variant secondary co border nhe,
- khong co icon,
- khong co fill overlay,
- khong co motion "button signature".

Ket luan:

- button hien tai dung duoc,
- nhung chua giong Medipro,
- va chua du chat rieng cho website moi.

### 3.4 Mau sac

Medipro palette goc:

- primary xanh dam y te `#07332F`,
- accent dao/peach `#F7A582`,
- nen hong trang am `#FFF7F4`,
- text den dam.

Build hien tai:

- primary xanh dam `#123C36`,
- accent dong/copper `#B7793E`,
- accent warm `#C65D3A`,
- lotus muted `#D9A7A0`,
- nen kem sang `#F7F1E8`.

Nhan xet:

- huong mau hien tai khong sai, thuc ra hop YHCT hon template demo,
- van de khong nam o palette token,
- van de nam o cach phan bo palette tren section va viec chua co motif support.

Hien tai mau dang cho cam giac:

- sang, sach, co tinh the che,
- nhung chua du lop nhan dien van hoa,
- chua du contrast nhan nho cho tung block quan trong.

### 3.5 Typography

Medipro goc:

- body font `Figtree`,
- display type theo theme va heading style Elementor.

Build hien tai:

- body token: `Be Vietnam Pro`,
- display token: `Cormorant Garamond`.

Nhan xet:

- cap font hien tai hop voi huong benh vien YHCT hon Medipro demo,
- heading serif giup tang chat van hoa va nghi le,
- body sans giup doc dai noi dung tin tuc/on dinh.

Van de:

- font token da khai bao, nhung chua thay lop nap font ro rang qua `next/font`,
- neu chua nap that thi giao dien se roi ve fallback system,
- micro-typography hien tai van con an toan, chua "co than thai" nhu target.

### 3.6 Hinh anh va motif co truyen

Trang dang co:

- anh that tu du lieu crawl,
- ornament CSS don gian: ring va lotus-arc,
- icon line-art co ban cho mot vai nhom YHCT.

Trang chua co:

- asset motif that trong `public/motifs`,
- trong dong quarter,
- trong dong ring,
- lotus watermark dung nghia,
- am duong minimal,
- herb pattern,
- serpentine medical seal,
- he icon co truyen day du.

Quan trong:

- `data/derived/homepage.json` va `data/derived/visual-guidelines.json` da co ten motif can dung,
- nhung app hien tai chua render bo motif do,
- nghia la "design brief da co, visual output chua co".

Ket luan:

- day la khoang thieu lon nhat cua homepage hien tai,
- va cung la ly do trang chua tao duoc cam giac YHCT Viet Nam ro rang.

## 4. Trang hien tai da co bao nhieu lop "giong Medipro"

Uoc luong:

- bo cuc va nhip section: `70% - 80%`
- hover va motion: `25% - 35%`
- button signature: `35% - 45%`
- lop nhan dien motif co truyen: `15% - 25%`
- muc do hoan thien visual tong the: `55% - 65%`

Giai thich:

- khung section da len,
- content da map,
- nhung phan "cam giac template" va "cam giac YHCT" deu chua day.

## 5. Nhung gi nen copy va khong nen copy tu Medipro

Nen copy:

- nhip reveal section khi scroll,
- image reveal nhe,
- hover co phan loai theo nhom card,
- button co motion signature,
- section contrast ro rang hon.

Khong nen copy nguyen xi:

- magic cursor,
- preloader manh,
- stock-photo clinic vibe,
- blob/dot background generic quoc te.

## 6. Thu tu bo sung hop ly

### Muc uu tien 1

- them `CTA band` va `FAQ` de du nhip section,
- them scroll reveal baseline cho heading, image, card,
- nang cap button thanh button system co overlay + icon.

### Muc uu tien 2

- tach hover theo nhom `service`, `news`, `gallery`, `department`,
- them image zoom cho `gallery/news`,
- them accent overlay cho `service/treatment`.

### Muc uu tien 3

- san xuat va dua vao app bo motif that trong `public/motifs`,
- gan motif dung section:
  - hero: `trong-dong-quarter`, `lotus-line-art`
  - about: `trong-dong-ring-thin`, `lotus-soft-watermark`
  - process: `am-duong-minimal`
  - faq: `lotus-soft-watermark`, `herb-line-pattern`
  - contact: `lotus-line-art`, `serpentine-medical-seal`

### Muc uu tien 4

- nap font bang `next/font`,
- tinh chinh typography scale va spacing cho heading/body/button.

## 7. Ket luan de ra quyet dinh

Neu cau hoi la "build hien tai da du hieu ung va hinh anh chua?" thi cau tra loi la:

- chua du so voi Medipro,
- chua du so voi brief YHCT,
- nhung da du nen tang de nang cap nhanh ma khong phai lam lai tu dau.

Viec can lam tiep khong phai la doi bo cuc mot lan nua.
Viec can lam tiep la bo sung `motion system + button system + motif system` vao bo cuc hien co.
