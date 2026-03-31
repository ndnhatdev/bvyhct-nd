# Tổng quan dự án

## 1. Bài toán

Website cũ `https://benhvienyhoccotruyennd.com/` đang chứa lượng nội dung lớn nhưng cấu trúc thông tin, điều hướng và cảm nhận thị giác chưa tương xứng với một bệnh viện chuyên khoa y học cổ truyền.

Mục tiêu của dự án:

- đập bỏ cấu trúc website cũ,
- tái sử dụng toàn bộ nội dung đã crawl về local,
- triển khai lại trên khung giao diện Medipro trong thư mục `template`,
- Việt hóa mạnh về mặt hình ảnh, icon, hoạ tiết và ngôn ngữ trình bày để bám sát bản sắc y học cổ truyền Việt Nam.

## 2. Nguồn dữ liệu đầu vào

### 2.1 Nguồn site cũ

Thư mục nguồn:

- `D:\projects\internal\bvyhct-nd\benhvienyhoccotruyennd.com`

Thành phần chính:

- `imports/content-items.jsonl`: nội dung chuẩn hóa của bài viết và trang
- `imports/media-items.jsonl`: thư viện media chuẩn hóa
- `html/`: snapshot HTML của toàn bộ URL public
- `assets/`: toàn bộ ảnh, PDF, file đính kèm, asset public
- `reports/site-analysis.md`: báo cáo crawl

### 2.2 Nguồn theme mẫu

Thư mục nguồn:

- `D:\projects\internal\bvyhct-nd\template`

Thành phần chính:

- `site-home.html`: HTML homepage mẫu Medipro
- `medipro-style.css`, `medipro-css-variable.css`, `medipro-post-6.css`, `medipro-post-8.css`
- `medipro-theme-analysis.md`: phân tích theme, token, component, tương tác

## 3. Dữ liệu đã xác minh

Theo dữ liệu crawl local:

- `275` bài viết
- `3` trang tĩnh
- `278` content items tổng cộng
- `987` media items
- `657` ảnh
- `330` file tài liệu
- `288` URL public HTML
- `2079` asset public đã tải về

Phân bố category hiện tại:

| Nhóm nội dung | Số lượng |
|---|---:|
| Tin tức | 248 |
| Thông tin thuốc | 18 |
| Hoạt động | 17 |
| Hình ảnh | 10 |
| Giới thiệu | 3 |
| Cơ cấu - Tổ chức | 1 |

## 4. Hiện trạng website cũ

### 4.1 Điểm đang có

- Nội dung công khai khá đầy đủ và liên tục cập nhật.
- Có dữ liệu lịch sử từ nhiều năm, đặc biệt giai đoạn `2019` đến `2026`.
- Có nhiều file đính kèm liên quan đến thông báo, công khai, văn bản, PDF, biểu mẫu.
- Có thư viện ảnh hoạt động thực tế của bệnh viện.

### 4.2 Điểm yếu chính

- Cấu trúc homepage thiên về liệt kê khối nội dung hơn là dẫn dắt trải nghiệm.
- Nhóm `Tin tức` đang ôm quá nhiều loại nội dung khác nhau: thông báo, công khai, báo giá, chào giá, hoạt động, văn bản.
- Nhiều liên kết phòng ban/khoa trên homepage hiện là placeholder hoặc chưa có landing page thật.
- Giao diện cũ thiếu hệ thống phân cấp thông tin rõ ràng, khó tìm nhanh.
- Nhận diện thị giác chưa thể hiện rõ “y học cổ truyền Việt Nam”.

## 5. Hiểu đúng bản chất sản phẩm mới

Website mới không nên là:

- một bản thay skin,
- một bản clone Medipro giữ nguyên nội dung demo,
- một homepage đẹp nhưng data bên dưới vẫn rối như cũ.

Website mới phải là:

- một cổng thông tin bệnh viện có điều hướng rõ,
- một thư viện nội dung công khai có thể tra cứu,
- một lớp thương hiệu mới mang tinh thần Đông y, Việt Nam, bệnh viện công lập nhưng vẫn hiện đại,
- một hệ thống có thể tiếp tục cập nhật nội dung thật sau khi go-live.

## 6. Hướng chiến lược

### 6.1 Giữ

- toàn bộ nội dung public từ site cũ,
- các file đính kèm và thư viện ảnh,
- phần tốt của Medipro: bố cục rộng, CTA rõ, card rõ ràng, responsive ổn.

### 6.2 Thay

- menu và kiến trúc thông tin,
- logic homepage,
- toàn bộ icon/demo imagery mang tính hospital generic quốc tế,
- nhịp nội dung của các section,
- câu chữ, nhãn điều hướng và thứ tự ưu tiên nội dung.

### 6.3 Bổ sung

- taxonomy mới cho thông báo, đấu thầu, công khai, hoạt động, dược lâm sàng,
- trang phòng ban/chuyên khoa thật,
- hệ thư viện ảnh rõ ràng,
- lớp visual dành riêng cho y học cổ truyền Việt Nam.

## 7. Kết luận định hướng

Trọng tâm của dự án là “nạp dữ liệu cũ vào một sản phẩm mới có cấu trúc đúng”.

Nếu làm đúng, kết quả cuối cùng sẽ:

- không mất dữ liệu,
- dễ tìm hơn site cũ,
- thuyết phục hơn về hình ảnh thương hiệu,
- tạo nền tốt để đội vận hành cập nhật nội dung lâu dài.
