# Audit checklist 2.1 đến 2.4

## 1. Mục tiêu

Tài liệu này audit lại phần đã đánh dấu hoàn thành trong checklist `2.1` đến `2.4` để xác nhận:

- mục nào đã làm đúng và có artefact thật,
- mục nào đúng về hướng nhưng đang tick sớm,
- mục nào cần chỉnh wording để phản ánh đúng hiện trạng repo.

Lưu ý:

- đây là audit snapshot tại thời điểm rà soát,
- các lệch về `homepage.json` và generator đã được xử lý sau audit này,
- trạng thái checklist hiện hành cần ưu tiên đọc ở [10-checklist-hoan-thanh-du-an.md](D:/projects/internal/bvyhct-nd/docs/10-checklist-hoan-thanh-du-an.md).

## 2. Kết luận nhanh

Tổng quan:

- `2.1`: cơ bản đúng, nhưng wording đang mơ hồ vì có `2` tài liệu cùng mang prefix `11-`
- `2.2`: phần lớn đúng, nhưng mapping `feed/curated` và `homepage.json` chưa đồng bộ với outline homepage mở rộng `14` section
- `2.3`: data layer đã được dựng khá chắc, nhưng mục `kiểm tra app chỉ đọc data/derived` đang tick sớm vì `apps/web` chưa tồn tại
- `2.4`: shortlist ảnh, palette và typography đã có; riêng `icon` và `motif` mới ở mức baseline guideline, chưa phải asset thành phẩm

Nói ngắn gọn:

- nền tảng có thật,
- checklist đang hơi lạc quan hơn hiện trạng ở vài mục,
- cần chỉnh checklist để đội triển khai không hiểu sai.

## 3. Audit chi tiết

## 3.1 Mục 2.1 Chốt tài liệu

Trạng thái: `Đúng phần lớn`

Các điểm đã đúng:

- docs `01` đến `09` đã được xác lập là authoritative layer trong [site-config.json](D:/projects/internal/bvyhct-nd/data/derived/site-config.json#L19)
- rule homepage `flat-card`, `cardRadius = 0`, `cardShadow = none` đã được khóa trong [site-config.json](D:/projects/internal/bvyhct-nd/data/derived/site-config.json#L31) và [visual-guidelines.json](D:/projects/internal/bvyhct-nd/data/derived/visual-guidelines.json#L54)
- vai trò repo `docs / template / raw crawl / apps/web / data/derived` đã được khóa trong [site-config.json](D:/projects/internal/bvyhct-nd/data/derived/site-config.json#L11)

Điểm cần chỉnh:

- checklist đang ghi `tài liệu 11` ở [10-checklist-hoan-thanh-du-an.md](D:/projects/internal/bvyhct-nd/docs/10-checklist-hoan-thanh-du-an.md#L12)
- nhưng thực tế repo đang có cả [11-baseline-thuc-thi-2-1-den-2-4.md](D:/projects/internal/bvyhct-nd/docs/11-baseline-thuc-thi-2-1-den-2-4.md#L1) và [11-mo-rong-outline-section-homepage.md](D:/projects/internal/bvyhct-nd/docs/11-mo-rong-outline-section-homepage.md#L1)

Kết luận:

- `2.1` không sai về bản chất
- nhưng cần ghi rõ filename thay vì nói chung là `tài liệu 11`

## 3.2 Mục 2.2 Chốt dữ liệu

Trạng thái: `Đúng nhưng chưa đồng bộ hoàn toàn`

Các điểm đã đúng:

- raw source đã được chốt rõ trong [11-baseline-thuc-thi-2-1-den-2-4.md](D:/projects/internal/bvyhct-nd/docs/11-baseline-thuc-thi-2-1-den-2-4.md#L60)
- mapping category cũ sang content type mới đã có thật trong [categories.json](D:/projects/internal/bvyhct-nd/data/derived/categories.json#L5) và thống kê type ở [categories.json](D:/projects/internal/bvyhct-nd/data/derived/categories.json#L61)
- danh sách trang tĩnh phải dựng thật đã có trong [11-baseline-thuc-thi-2-1-den-2-4.md](D:/projects/internal/bvyhct-nd/docs/11-baseline-thuc-thi-2-1-den-2-4.md#L94) và dữ liệu planned pages nằm trong [pages.json](D:/projects/internal/bvyhct-nd/data/derived/pages.json#L196)
- redirect map đã được sinh thật tại [redirects.json](D:/projects/internal/bvyhct-nd/data/derived/redirects.json#L1)
- quyết định chưa mở section `Bài thuốc` riêng là hợp lý và đã được ghi rõ ở [11-baseline-thuc-thi-2-1-den-2-4.md](D:/projects/internal/bvyhct-nd/docs/11-baseline-thuc-thi-2-1-den-2-4.md#L140) và [11-mo-rong-outline-section-homepage.md](D:/projects/internal/bvyhct-nd/docs/11-mo-rong-outline-section-homepage.md#L144)

Điểm chưa khớp:

- tài liệu mở rộng homepage đã chốt hướng `14` section ở [11-mo-rong-outline-section-homepage.md](D:/projects/internal/bvyhct-nd/docs/11-mo-rong-outline-section-homepage.md#L24) và outline final ở [11-mo-rong-outline-section-homepage.md](D:/projects/internal/bvyhct-nd/docs/11-mo-rong-outline-section-homepage.md#L184)
- nhưng [homepage.json](D:/projects/internal/bvyhct-nd/data/derived/homepage.json#L7) hiện chỉ có `9` section baseline: `hero`, `quick-links`, `about`, `departments`, `process`, `news-hub`, `gallery`, `patient-guide`, `contact`
- generator cũng đang build đúng bộ `9` section cũ trong [generate-derived-data.py](D:/projects/internal/bvyhct-nd/scripts/content/generate-derived-data.py#L423)

Kết luận:

- raw data, phân loại content/media, page plan, redirect map: `đạt`
- mapping section `feed được ngay / curated` cho homepage mở rộng: `chưa khóa xong`

## 3.3 Mục 2.3 Tạo lớp dữ liệu cho app

Trạng thái: `Đúng phần lớn nhưng có 1 mục tick sớm`

Các điểm đã đúng:

- schema contract đã tồn tại thật trong `data/derived/schemas/**`
- các file dẫn xuất chính đã được sinh thật trong `data/derived/`
- generator đã tồn tại ở [generate-derived-data.py](D:/projects/internal/bvyhct-nd/scripts/content/generate-derived-data.py#L1)
- boundary checker đã tồn tại ở [check-app-data-boundary.py](D:/projects/internal/bvyhct-nd/scripts/content/check-app-data-boundary.py#L1)
- README của data layer đã khóa đúng nguyên tắc ở [data/derived/README.md](D:/projects/internal/bvyhct-nd/data/derived/README.md#L1)

Điểm tick sớm:

- checklist đang tick `Kiểm tra app chỉ đọc dữ liệu từ data/derived` ở [10-checklist-hoan-thanh-du-an.md](D:/projects/internal/bvyhct-nd/docs/10-checklist-hoan-thanh-du-an.md#L38)
- nhưng boundary report ghi rõ `appExists = false` trong [app-data-boundary.json](D:/projects/internal/bvyhct-nd/data/derived/_reports/app-data-boundary.json#L4)
- note cũng ghi rõ chưa có runtime consumer nào để kiểm tra thực tế ở [app-data-boundary.json](D:/projects/internal/bvyhct-nd/data/derived/_reports/app-data-boundary.json#L6)

Kết luận:

- có thể tick `đã thiết lập boundary check`
- chưa nên tick `đã xác nhận app runtime chỉ đọc derived`, vì app chưa được scaffold

## 3.4 Mục 2.4 Chốt asset và visual

Trạng thái: `Chỉ đúng một phần`

Các điểm đã đúng:

- shortlist ảnh cho `hero`, `about`, `news`, `contact` đã tồn tại thật trong [asset-shortlists.json](D:/projects/internal/bvyhct-nd/data/derived/asset-shortlists.json#L11)
- palette đã được chốt trong [visual-guidelines.json](D:/projects/internal/bvyhct-nd/data/derived/visual-guidelines.json#L21)
- typography đã được chốt trong [visual-guidelines.json](D:/projects/internal/bvyhct-nd/data/derived/visual-guidelines.json#L31)
- rule visual `flat-card` đã được chốt trong [visual-guidelines.json](D:/projects/internal/bvyhct-nd/data/derived/visual-guidelines.json#L56)

Điểm chưa nên coi là hoàn tất:

- shortlist ảnh hiện vẫn có trạng thái `semantic-shortlist-pending-crop-review` trong [asset-shortlists.json](D:/projects/internal/bvyhct-nd/data/derived/asset-shortlists.json#L35)
- `iconSystem` trong [visual-guidelines.json](D:/projects/internal/bvyhct-nd/data/derived/visual-guidelines.json#L80) mới là baseline định hướng
- `motifSystem` trong [visual-guidelines.json](D:/projects/internal/bvyhct-nd/data/derived/visual-guidelines.json#L108) mới là danh sách yêu cầu và usage map
- repo hiện chưa có thư mục asset thành phẩm kiểu `icons/`, `motifs/` hoặc file `.svg` tương ứng

Kết luận:

- `palette`, `typography`, `visual rule`: `đạt`
- `shortlist ảnh`: `đạt mức baseline`, chưa phải approved final crop
- `thiết kế bộ icon`, `thiết kế bộ motif`: `chưa đạt nếu hiểu là asset thành phẩm`

## 4. Kết luận chấm trạng thái

| Mục | Đánh giá | Kết luận |
|---|---|---|
| `2.1` | Pass with wording fix | đúng nền tảng, cần bỏ mơ hồ về `tài liệu 11` |
| `2.2` | Partial pass | phần data/mapping ổn, nhưng homepage baseline chưa khớp outline `14` section |
| `2.3` | Partial pass | schema + generator + boundary tooling có thật, nhưng chưa thể xác nhận runtime app |
| `2.4` | Partial pass | shortlist/palette/typography có thật, icon/motif mới ở mức guideline |

## 5. Khuyến nghị chỉnh ngay

1. Đổi wording trong checklist để ghi rõ:
   `11-mo-rong-outline-section-homepage.md` là outline homepage.
   `11-baseline-thuc-thi-2-1-den-2-4.md` là baseline implementation.
2. Bỏ dấu hoàn thành ở mục xác nhận runtime app chỉ đọc `data/derived` cho đến khi `apps/web` tồn tại.
3. Tách riêng `baseline icon/motif system` với `asset icon/motif thành phẩm`.
4. Thêm một mục chưa hoàn thành để đồng bộ `homepage.json` và generator với outline homepage `14` section.

## 6. Chốt cuối

Nếu đánh giá nghiêm ngặt theo artefact đang có, thì:

- `2.1` có thể coi là `đúng`
- `2.2` và `2.3` là `đúng phần lớn nhưng chưa khóa hoàn toàn`
- `2.4` đang `tick quá tay`

Nói ngắn gọn:

- hướng làm là đúng,
- nền triển khai là có thật,
- nhưng checklist cần phản ánh đúng mức hoàn thành để đội build không hiểu nhầm rằng asset và homepage data contract đã hoàn tất 100%.
