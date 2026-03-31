# Rà soát section homepage và chất liệu hình ảnh

## 1. Kết luận nhanh

Hiện tại phần hình ảnh cổ truyền chưa được triển khai vào theme.

Trạng thái thực tế:

- chưa có background motif mới cho trống đồng, sen, âm dương, kim châm, thảo dược, bấm huyệt, con rắn y học,
- chưa có bộ icon mới cho các section dịch vụ/phòng ban,
- các nền trang trí vẫn đang là asset demo của Medipro,
- style hình ảnh hiện tại của theme đã có sẵn khung rất tốt để thay asset: pill/capsule, flat card, shine hover, ít shadow.

## 2. Các asset demo đang tồn tại trong template

Các background/decorative asset demo chính đang thấy trong `template/site-home.html` và `template/medipro-post-6.css`:

- `half-shape.png`
- `half-circle-img.png`
- `white-dots-img.png`
- `about-bg.png`
- `half-circle-3.png`
- `home-contact-form-bg.jpg`

Đây là các asset cần thay hoặc Việt hóa lại.

## 3. Tổng số section homepage hiện tại

Homepage Medipro hiện có `10` section chính:

1. Hero
2. Highlight / CTA cards
3. About / image collage
4. Services grid
5. Appointment CTA
6. How we work / process
7. FAQ + image + counters
8. Testimonial
9. Blog / news
10. Contact form

## 4. Rule thị giác chung cần giữ

Những thứ nên giữ từ Medipro:

- bố cục section rộng và thoáng,
- ảnh crop dạng pill/capsule cho hero và about,
- hover ảnh kiểu `shine sweep`,
- card khá phẳng, ít bóng,
- dùng border và background block nhiều hơn là shadow dày.

Những thứ cần thay:

- blob nền màu da và shape generic,
- ảnh doctor stock quốc tế,
- icon generic clinic,
- testimonial avatar giả,
- background photo demo không liên quan Việt Nam.

## 4.1 Quyết định cập nhật sau audit card

Tài liệu này được cập nhật để khớp với quyết định mới ở tài liệu `07`.

Quyết định cuối cho homepage hiện tại:

- toàn bộ `card/panel` chính trên homepage dùng rule `không bo góc`,
- `không dùng shadow` để tạo cảm giác card nổi,
- `ảnh` vẫn có thể giữ crop đặc thù:
  - `pill/capsule` cho hero và about,
  - bo mềm cho một số ảnh lớn dạng section nếu ảnh đứng độc lập, không phải card.

Nói ngắn gọn:

- `card = góc vuông`,
- `image = có thể bo theo ngữ cảnh`.

## 5. Trả lời thẳng cho hình anh gửi kèm

Section trong ảnh anh gửi tương ứng với `Section 3 - About / image collage`.

Hiện trạng của section này:

- đang dùng `about-bg.png` làm blob nền lớn màu be/hồng nhạt,
- có lớp `white-dots-img` chấm đen ở cụm ảnh,
- có 2 ảnh đứng bo capsule và 1 ảnh ngang bo tròn mềm,
- chưa có trống đồng hay hoa sen thay vào.

Kết luận:

- phần anh mô tả `trám đen` và `vết loang màu da` vẫn chưa được thay,
- đây chính là section nên thay đầu tiên bằng chất liệu `trống đồng` hoặc `hoa sen`.

Khuyến nghị triển khai cho section này:

- nếu section nói về lịch sử, bản sắc, truyền thống:
  dùng `trống đồng` mờ phía sau cụm ảnh
- nếu section nói về chăm sóc, điều trị, con người:
  dùng `hoa sen` line-art hoặc cánh sen mờ
- vẫn giữ crop ảnh dạng pill/capsule
- không dùng bóng đen dày
- chỉ dùng `soft ambient shadow` rất nhẹ hoặc bỏ shadow hoàn toàn

## 6. Ma trận section-by-section

| # | Section hiện tại | Nội dung mới nên chuyển thành | Background nên dùng | Ảnh nên dùng | Crop / shape | Shadow | Ghi chú |
|---|---|---|---|---|---|---|---|
| 1 | Hero | Giới thiệu bệnh viện và định vị YHCT | Trống đồng góc trái + vòng tròn mờ phía phải | 1 ảnh bệnh viện, 1 ảnh châm cứu hoặc bác sĩ YHCT | 2 ảnh pill dọc | Không bóng hoặc bóng rất nhẹ | Giữ style hero mạnh, nền tối |
| 2 | Highlight cards | Truy cập nhanh, hotline, danh mục giá, hướng dẫn | Không cần ảnh lớn, chỉ motif sen hoặc serpentine rất mờ | Không cần photo chính | Card chữ, icon lớn | Không bóng | Block này nên thiên thông tin |
| 3 | About collage | Giới thiệu bệnh viện, lịch sử, giá trị cốt lõi | Trống đồng hoặc sen tùy thông điệp | Ảnh bệnh viện thật, bác sĩ, phục hồi chức năng, châm cứu | 2 pill dọc + 1 ảnh ngang bo mềm | Không bóng đen | Đây là section ưu tiên thay ngay |
| 4 | Services grid | Chuyên khoa và phòng ban | Nền sạch, có thể thêm họa tiết âm dương hoặc thảo dược rất mờ | Không bắt buộc ảnh, nên dùng icon riêng | Card vuông cạnh, không pill | Không bóng | Card nên flat, rõ ràng, có hover overlay |
| 5 | Appointment CTA | Hướng dẫn người bệnh hoặc CTA liên hệ | Nền đậm, có watermark trống đồng nhỏ | Không cần ảnh lớn | CTA band hoặc panel | Không bóng | Không nên dùng booking demo nếu chưa có flow thật |
| 6 | How we work | Quy trình khám chữa bệnh | Họa tiết line-art nhẹ, ưu tiên âm dương tối giản hoặc vòng trống đồng mảnh | Có thể không dùng photo | Step card / icon block | Không bóng | Tập trung vào icon + process |
| 7 | FAQ + image | Hướng dẫn người bệnh / câu hỏi thường gặp | Sen hoặc thảo dược nhẹ ở nền sau ảnh | Ảnh tư vấn, bấm huyệt, chăm sóc người bệnh | Ảnh lớn có thể bo 24-32px, card/counter vuông cạnh | Không bóng | Counter card chồng lên ảnh vẫn giữ được |
| 8 | Testimonial | Nên thay bằng thành tựu, thống kê, giá trị cốt lõi | Trống đồng mờ hoặc pattern trung tính | Nếu giữ ảnh thì dùng ảnh hoạt động thật, không dùng avatar giả | Card vuông cạnh, có thể không cần ảnh | Không bóng | Khuyến nghị bỏ testimonial demo |
| 9 | Blog / news | Tin mới, thông báo, công khai, thông tin thuốc | Nền sáng sạch, không cần motif lớn | Ảnh thật từ thư viện hoạt động bệnh viện | Card và thumbnail vuông cạnh cho homepage hiện tại | Không bóng | Giữ hover shine + scale nhẹ |
| 10 | Contact form | Liên hệ, bản đồ, hỗ trợ người bệnh | Ảnh nền bệnh viện thật + sen hoặc họa tiết góc | Ảnh ngoại cảnh hoặc không gian bệnh viện | Form panel vuông cạnh, ảnh có thể bo nhẹ nếu tách riêng | Không bóng dày | Tránh background demo kiểu clinic stock |

## 7. Phân tích chi tiết từng section

## 7.1 Section 1: Hero

Hiện trạng:

- nền xanh đậm
- có `half-shape` và `half-circle`
- 2 ảnh bo capsule

Khuyến nghị:

- thay `half-shape` bằng 1 mảng hoa sen hình cánh cong hoặc họa tiết mây cách điệu nhẹ
- thay `half-circle` bằng 1 phần tư trống đồng hoặc vòng trống đồng mờ
- ảnh hero nên là:
  - ảnh cơ sở bệnh viện hoặc sảnh chính
  - ảnh chuyên môn YHCT như châm cứu, xoa bóp bấm huyệt, dược liệu

Effect:

- bo góc: `999px`
- không đổ bóng mạnh
- giữ hover shine

## 7.2 Section 2: Highlight / CTA cards

Hiện trạng:

- 2 card thông tin màu đậm/peach
- không có ảnh chính

Khuyến nghị:

- đổi nội dung thành các khối truy cập nhanh
- thay icon bằng bộ icon riêng:
  - hotline
  - danh mục giá
  - thông tin thuốc
  - hướng dẫn khám

Effect:

- card vuông cạnh
- `border-radius: 0`
- không shadow

## 7.3 Section 3: About / image collage

Hiện trạng:

- đây là section trong ảnh anh gửi
- đang có blob nền `about-bg.png` + chấm đen
- 3 ảnh bo mềm

Khuyến nghị thay:

- phương án A:
  `trống đồng` mờ ở giữa sau cụm ảnh, `sen` line-art nhỏ ở góc trái
- phương án B:
  `sen` làm shape chính nếu section nói nhiều về chăm sóc, `trống đồng` chỉ làm watermark phụ

Ảnh phù hợp:

- ảnh cán bộ YHCT làm chuyên môn
- ảnh bấm huyệt hoặc châm cứu
- ảnh không gian bệnh viện

Effect:

- 2 ảnh dọc: `pill / capsule`
- 1 ảnh ngang: bo `28px` đến `36px`
- shadow: bỏ shadow đen, chỉ giữ `soft ambient shadow` 6-10%

## 7.4 Section 4: Services grid

Hiện trạng:

- card icon dịch vụ demo
- hover overlay accent

Khuyến nghị:

- không cần background photo
- thay icon demo bằng bộ icon:
  - kim châm
  - bấm huyệt
  - dược liệu
  - phục hồi chức năng
  - khám bệnh
  - điều trị nội trú

Effect:

- card chữ nhật đứng
- `border-radius: 0`
- flat, không shadow
- hover overlay vẫn giữ

## 7.5 Section 5: Appointment CTA

Hiện trạng:

- section CTA nền đậm

Khuyến nghị:

- đổi thành block `Hướng dẫn người bệnh`, `Đăng ký khám`, hoặc `Liên hệ nhanh`
- dùng 1 watermark trống đồng nhỏ hoặc serpentine y học rất mờ

Effect:

- khối text + button
- không cần ảnh lớn
- không shadow

## 7.6 Section 6: Process

Hiện trạng:

- section quy trình có icon step

Khuyến nghị:

- chuyển sang `Quy trình khám chữa bệnh`
- icon nên thiên chức năng, không trang trí quá nhiều
- motif nền nên rất nhẹ, không cạnh tranh với icon

Effect:

- icon card hoặc step block
- không bo góc
- không shadow

## 7.7 Section 7: FAQ + image

Hiện trạng:

- 1 ảnh lớn
- 2 counter card chồng lên
- FAQ accordion

Khuyến nghị:

- ảnh nên là tư vấn người bệnh, phục hồi chức năng, bấm huyệt
- background có thể dùng sen hoặc lá thảo dược line-art

Effect:

- ảnh bo `24px` đến `32px`
- counter card vuông cạnh
- FAQ accordion card vuông cạnh
- không shadow đậm

## 7.8 Section 8: Testimonial

Hiện trạng:

- slider testimonial với avatar tròn

Khuyến nghị:

- không nên giữ testimonial fake
- nên đổi thành:
  - thành tựu,
  - giải thưởng,
  - số liệu hoạt động,
  - giá trị cốt lõi

Nếu vẫn giữ card kiểu slider:

- không dùng avatar giả
- có thể dùng ảnh nhỏ của hoạt động thật hoặc icon huy hiệu

Effect:

- card flat, vuông cạnh
- avatar tròn nếu thật sự cần
- không shadow

## 7.9 Section 9: News

Hiện trạng:

- card blog ảnh chữ nhật

Khuyến nghị:

- rất phù hợp để dùng dữ liệu thật
- nên chia logic hiển thị:
  - Tin bệnh viện
  - Thông báo
  - Công khai
  - Thông tin thuốc

Effect:

- card và thumbnail vuông cạnh trong homepage hiện tại
- không shadow dày
- giữ hover shine + zoom nhẹ

## 7.10 Section 10: Contact

Hiện trạng:

- nền ảnh lớn demo
- form liên hệ

Khuyến nghị:

- đổi nền thành ảnh thật của bệnh viện hoặc không gian tiếp đón
- thêm hoạ tiết sen ở góc hoặc đường viền mảnh theo trống đồng

Effect:

- background cover có overlay nhẹ
- form panel sạch, vuông cạnh, không shadow dày
- ảnh minh họa bo mềm nếu tách riêng

## 8. Bộ quy tắc hiệu ứng hình ảnh

## 8.1 Khi nào dùng ảnh pill

Dùng cho:

- hero
- about
- section nhấn cảm xúc hoặc thương hiệu

Không dùng cho:

- blog card
- card dịch vụ
- card FAQ

## 8.2 Khi nào dùng ảnh vuông / chữ nhật bo mềm

Dùng cho:

- FAQ image
- contact image
- gallery card

Riêng homepage hiện tại sau audit card:

- card tin và thumbnail tin dùng góc vuông để đồng bộ hệ card,
- bo mềm chỉ giữ cho ảnh đứng độc lập ngoài card.

Radius phù hợp:

- `10px` đến `16px` cho card tin
- `24px` đến `32px` cho ảnh lớn dạng section

## 8.3 Có nên có bóng không

Khuyến nghị chung:

- không dùng bóng đen mạnh
- không dùng blob shadow kiểu stock clinic
- ưu tiên:
  - border mảnh,
  - nền block,
  - shadow rất nhẹ,
  - hoặc hoàn toàn không shadow

## 8.4 Hover ảnh

Nên giữ:

- shine sweep chéo
- scale nhẹ `1.03` đến `1.08`

Không nên:

- rotate mạnh
- glow neon
- shadow bật mạnh khi hover

## 9. Kết luận thực thi

Phần visual cổ truyền hiện chưa có trong code hay asset local.

Nhưng khung giao diện hiện tại đã đủ tốt để thay ngay nếu sản xuất được các lớp asset sau:

- background motif,
- icon hệ thống,
- ảnh thật đã tuyển chọn từ dữ liệu crawl,
- quy tắc crop đúng theo từng section.

Section cần ưu tiên thay đầu tiên:

1. Section 3 `About / image collage`
2. Section 1 `Hero`
3. Section 4 `Services grid`
4. Section 10 `Contact`
