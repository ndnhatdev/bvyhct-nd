# Brief asset cổ truyền cần sản xuất

## 1. Kết luận ngắn

Hiện tại chưa có bộ asset cổ truyền hoàn chỉnh để đổ vào theme.

Repo mới có:

- ảnh thật từ website cũ,
- asset demo Medipro,
- brief định hướng.

Repo chưa có:

- bộ motif nền vector hoặc PNG trong suốt,
- bộ icon chuyên biệt cho y học cổ truyền,
- bộ background thay thế trực tiếp cho `about-bg`, `half-shape`, `half-circle`, `white-dots`.

## 2. Bộ asset cần có ngay

## 2.1 Nhóm background motif

1. `trong-dong-full`
2. `trong-dong-quarter`
3. `trong-dong-ring-thin`
4. `lotus-petal-curve`
5. `lotus-line-art`
6. `lotus-soft-watermark`
7. `am-duong-minimal`
8. `am-duong-ring`
9. `herb-line-pattern`
10. `serpentine-medical-seal`

Yêu cầu:

- nền trong suốt
- ưu tiên SVG
- có 2 phiên bản:
  - line rõ
  - watermark mờ

## 2.2 Nhóm icon section

1. Kim châm
2. Xoa bóp bấm huyệt
3. Dược liệu
4. Sắc thuốc
5. Khám bệnh
6. Điều trị
7. Phục hồi chức năng
8. Nội trú
9. Ngoại trú
10. Thông tin thuốc
11. Công khai tài chính
12. Thư viện ảnh
13. Hotline
14. Liên hệ

Yêu cầu:

- cùng một style
- line hoặc line-fill nhẹ
- stroke đồng đều
- hỗ trợ nền sáng và nền tối

## 2.3 Nhóm ảnh thật cần tuyển chọn

1. Ảnh bệnh viện toàn cảnh
2. Ảnh khu khám chữa bệnh
3. Ảnh bác sĩ YHCT đang thăm khám
4. Ảnh châm cứu
5. Ảnh bấm huyệt
6. Ảnh phục hồi chức năng
7. Ảnh dược liệu hoặc khu thuốc
8. Ảnh hoạt động sự kiện
9. Ảnh lãnh đạo / ban giám đốc
10. Ảnh khoa phòng

## 3. Mapping asset theo section

| Section | Asset nền chính | Asset phụ | Ảnh chính |
|---|---|---|---|
| Hero | Trống đồng quarter | Sen line-art hoặc mây cong | Bệnh viện + chuyên môn YHCT |
| Highlight cards | Không cần ảnh nền lớn | Icon hệ thống | Không bắt buộc |
| About collage | Trống đồng ring hoặc lotus watermark | Dots thay bằng pattern nhẹ | Ảnh người thật bệnh viện |
| Services | Không cần background lớn | Icon chuyên ngành | Không bắt buộc |
| CTA dark | Trống đồng nhỏ hoặc serpentine seal | Không bắt buộc | Không bắt buộc |
| Process | Âm dương line hoặc ring mảnh | Icon step | Không bắt buộc |
| FAQ | Sen mềm hoặc herb pattern | Counter card accent | Ảnh tư vấn/chăm sóc |
| Stats/Testimonial replacement | Trống đồng mờ | Icon huy hiệu | Có thể không cần ảnh |
| News | Không cần background lớn | Badge taxonomy | Ảnh bài viết thật |
| Contact | Ảnh bệnh viện thật | Sen góc hoặc họa tiết mảnh | Ảnh ngoại cảnh / map block |

## 4. Rule màu cho asset

Asset không nên quá nhiều màu.

Khuyến nghị:

- đồng sẫm
- xanh than
- kem nhạt
- hồng sen muted
- xanh lá thảo dược muted

Tránh:

- đỏ tươi, vàng tươi kiểu lễ hội
- gradient quá rực
- icon nhiều chi tiết nhỏ

## 5. Rule kỹ thuật

## 5.1 Background motif

- định dạng: `SVG` ưu tiên, fallback `PNG`
- opacity khi dùng làm watermark:
  - `4%` đến `12%`
- không dùng chi tiết quá dày
- phải đọc tốt cả trên nền sáng và nền tối

## 5.2 Icon

- kích thước base:
  - `24px`
  - `32px`
  - `48px`
  - `64px`
- cần có phiên bản mono và accent

## 5.3 Ảnh thật

- ưu tiên ảnh ngang chất lượng cao
- tránh ảnh mờ, ánh sáng xấu
- cần đủ khoảng trống để crop pill hoặc chữ nhật

## 6. Mức ưu tiên sản xuất

## Ưu tiên 1

- trống đồng watermark
- sen line-art
- bộ icon dịch vụ/chuyên khoa
- 6 ảnh thật cho hero/about/contact/news

## Ưu tiên 2

- âm dương minimal
- herb pattern
- serpentine medical seal
- bộ ảnh gallery tuyển chọn

## Ưu tiên 3

- asset phụ cho footer, divider, badge, empty state

## 7. Câu trả lời chốt cho câu hỏi “đã có chưa”

Chưa.

Chính xác hơn:

- đã có khung section để gắn asset mới,
- đã có dữ liệu ảnh thật từ website cũ để tuyển chọn,
- chưa có bộ asset cổ truyền thành phẩm để dùng ngay trong nền và icon.

## 8. Bước tiếp theo hợp lý

Từ brief này có thể triển khai tiếp một trong 3 hướng:

1. Tuyển ảnh thật từ dữ liệu crawl và lập shortlist cho từng section.
2. Thiết kế bộ icon và motif SVG đầu tiên.
3. Chỉnh thẳng `template/site-home.html` và CSS để mockup version cổ truyền.
