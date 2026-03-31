# Kiến trúc nội dung và kế hoạch migrate

## 1. Kết luận từ content audit

Site cũ đang có lượng nội dung lớn nhưng taxonomy hiện tại chưa phản ánh đúng bản chất nội dung.

### 1.1 Vấn đề lớn nhất

Category `Tin tức` đang chứa rất nhiều loại bài khác nhau:

- công khai tài chính và ngân sách,
- mời chào giá, mời thầu, báo giá,
- thông báo hành chính,
- tin hoạt động,
- nội dung truyền thông chung.

Nếu bê nguyên taxonomy này sang site mới, giao diện mới sẽ đẹp hơn nhưng việc tra cứu vẫn rối.

### 1.2 Quan sát quan trọng

- `Giới thiệu`, `Cơ cấu - Tổ chức`, `Hình ảnh`, `Hoạt động`, `Thông tin thuốc` có logic tương đối rõ.
- `Tin tức` cần được tách thành nhiều nhánh biên tập.
- Một số mục như `Ban Giám đốc đương nhiệm`, `Phòng Tài chính – Kế toán`, `Khoa Nội` đang xuất hiện như link truy cập nhanh nhưng chưa có landing page thật trong cấu trúc cũ.

## 2. Kiến trúc thông tin mới đề xuất

## 2.1 Menu cấp 1

1. Trang chủ
2. Giới thiệu
3. Chuyên khoa & Phòng ban
4. Tin tức & Thông báo
5. Thông tin thuốc
6. Thư viện ảnh
7. Liên hệ

## 2.2 Menu cấp 2 đề xuất

### Giới thiệu

- Lời giới thiệu
- Lịch sử hình thành và phát triển
- Những phần thưởng cao quý
- Cơ cấu tổ chức

### Chuyên khoa & Phòng ban

- Ban giám đốc
- Các phòng chức năng
- Các khoa lâm sàng
- Các khoa cận lâm sàng

### Tin tức & Thông báo

- Tin bệnh viện
- Thông báo chung
- Đấu thầu / chào giá / mua sắm
- Công khai tài chính
- Hoạt động đoàn thể

### Thông tin thuốc

- Cảnh báo thuốc
- Thu hồi thuốc
- Bản tin thông tin thuốc

### Thư viện ảnh

- Sự kiện nổi bật
- Hoạt động chuyên môn
- Kỷ niệm và đoàn thể

## 3. Cấu trúc homepage mới

Homepage mới nên dùng khung section của Medipro nhưng thay logic nội dung theo site cũ.

## 3.1 Mapping section

| Section Medipro | Mục tiêu mới | Nguồn nội dung |
|---|---|---|
| Hero | Giới thiệu nhanh bệnh viện, CTA liên hệ, CTA xem tin mới | Trang chủ cũ + giới thiệu |
| Quick services | Truy cập nhanh tới nhóm nội dung quan trọng | Danh mục giá, liên hệ, tin tức, thông tin thuốc, thư viện ảnh |
| About | Lời giới thiệu và lịch sử bệnh viện | 3 bài trong nhóm `Giới thiệu` |
| Services / Treatment | Chuyển thành `Chuyên khoa & Phòng ban` | hiện cần tạo landing page mới |
| How we work | Chuyển thành `Quy trình khám chữa bệnh` | nội dung biên tập mới |
| FAQ | Chuyển thành `Hướng dẫn người bệnh` hoặc `Câu hỏi thường gặp` | nội dung biên tập mới |
| Blog | Dùng cho `Tin mới / Thông báo mới` | nhóm bài mới nhất |
| Testimonial | Không nên dùng ngay nếu không có dữ liệu thật | tạm bỏ hoặc thay bằng thống kê |
| Contact section | Giữ và địa phương hóa | Liên hệ, hotline, bản đồ |

## 3.2 Cấu trúc khuyến nghị cho homepage

1. Hero giới thiệu bệnh viện và định vị chuyên ngành.
2. Khối truy cập nhanh.
3. Giới thiệu ngắn về bệnh viện.
4. Chuyên khoa, khoa và phòng ban.
5. Quy trình khám chữa bệnh.
6. Tin mới, thông báo mới, công khai mới.
7. Thư viện ảnh hoạt động.
8. Hướng dẫn người bệnh và liên hệ.

## 4. Mô hình dữ liệu mới đề xuất

Để site mới vận hành lâu dài, nội dung nên được tổ chức thành các content type rõ ràng hơn.

## 4.1 Content type cốt lõi

| Content type | Mục đích |
|---|---|
| Page | các trang tĩnh nền tảng |
| Post | tin tức truyền thông chung |
| Notice | thông báo bệnh viện |
| ProcurementNotice | chào giá, mời thầu, mua sắm |
| PublicDisclosure | công khai ngân sách, tài chính, quyết toán |
| DrugSafetyPost | cảnh báo/thu hồi/bản tin thuốc |
| ActivityPost | hoạt động sự kiện, đoàn thể |
| Gallery | bài thư viện ảnh |
| Department | phòng ban/khoa |
| Attachment | file đính kèm, PDF, XLSX, DOC |

## 4.2 Vì sao phải tách

Lý do không nên giữ một loại `post` duy nhất:

- người dùng cuối cần tìm nhanh,
- quản trị nội dung cần lọc đúng nhóm bài,
- homepage cần kéo đúng nguồn dữ liệu cho từng block,
- URL và breadcrumb cần rõ ý nghĩa.

## 5. Quy tắc migrate đề xuất

## 5.1 Giữ nguyên

- tiêu đề bài,
- ngày đăng,
- slug cũ nếu có thể,
- file đính kèm,
- ảnh đại diện và thư viện ảnh liên quan.

## 5.2 Chuẩn hóa lại

- category,
- type bài viết,
- excerpt,
- ảnh cover cho những bài đang thiếu,
- liên kết nội bộ trong nội dung cũ nếu cần cập nhật.

## 5.3 Rule phân loại lại nhóm `Tin tức`

Rule gợi ý khi migrate:

- Tiêu đề chứa `Chào giá`, `Báo giá`, `Mời thầu`, `Đấu thầu`, `Chỉ định thầu`:
  chuyển sang `ProcurementNotice`
- Tiêu đề chứa `Công khai`, `Dự toán`, `Quyết toán`, `Ngân sách`, `Niêm yết`:
  chuyển sang `PublicDisclosure`
- Tiêu đề chứa `Thu hồi thuốc`, `Cảnh báo thuốc`, `Bản tin thông tin thuốc`:
  chuyển sang `DrugSafetyPost`
- Tiêu đề thiên về sự kiện, lễ kỷ niệm, hội thi, đón tiếp đoàn:
  chuyển sang `ActivityPost`
- Phần còn lại:
  chuyển sang `Post` hoặc `Notice` tùy mục đích biên tập

## 5.4 Trang tĩnh cần dựng thật

Hiện trạng crawl cho thấy cần ưu tiên tạo các landing page thật cho:

- Ban giám đốc
- Phòng Tài chính – Kế toán
- Phòng Kế hoạch Tổng hợp
- Phòng Điều dưỡng
- Phòng Hành chính – Tổ chức
- Khoa Nội
- Khoa Ngoại
- Khoa Nhi – Thận
- Khoa Châm cứu
- Khoa Phụ
- Khoa Phục hồi chức năng

Nếu chưa có đủ dữ liệu chi tiết cho từng đơn vị, giai đoạn 1 vẫn nên tạo page khung với:

- tên đơn vị,
- chức năng nhiệm vụ,
- nhân sự phụ trách,
- thông tin liên hệ nội bộ nếu có,
- ảnh minh họa thật từ thư viện ảnh.

## 6. Dữ liệu nguồn để dùng khi migrate

### 6.1 Nội dung chuẩn hóa

- `D:\projects\internal\bvyhct-nd\benhvienyhoccotruyennd.com\imports\content-items.jsonl`

### 6.2 Media chuẩn hóa

- `D:\projects\internal\bvyhct-nd\benhvienyhoccotruyennd.com\imports\media-items.jsonl`

### 6.3 HTML gốc để đối chiếu

- `D:\projects\internal\bvyhct-nd\benhvienyhoccotruyennd.com\html`

### 6.4 Asset gốc

- `D:\projects\internal\bvyhct-nd\benhvienyhoccotruyennd.com\assets`

### 6.5 Lớp dữ liệu dẫn xuất cho app mới

Để tài liệu kỹ thuật khớp với phương án source tree ở tài liệu `08`, cần chốt thêm một nguyên tắc:

- `content-items.jsonl` và `media-items.jsonl` là nguồn đầu vào để migrate,
- app runtime không nên đọc trực tiếp hai file này,
- cần sinh ra một lớp `data/derived` để Next.js app sử dụng,
- redirect, navigation, homepage config và media manifest cũng nên được sinh ở lớp này.

Nói ngắn gọn:

- `benhvienyhoccotruyennd.com/**` là raw source,
- `data/derived/**` mới là application content layer.

## 7. Redirect và SEO

Vì site mới sẽ thay cấu trúc, cần chuẩn bị:

- mapping URL cũ sang URL mới,
- redirect `301` cho các bài/trang giữ nguyên slug,
- redirect theo taxonomy cho category page cũ,
- giữ nguyên file đính kèm public nếu không đổi nơi lưu trữ.

## 8. Kết luận triển khai

Muốn site mới sạch, homepage đẹp và vận hành tốt, cần xem migrate là bài toán “phân loại lại nội dung”, không chỉ là “đổ bài vào theme”.

Đầu việc bắt buộc của giai đoạn dữ liệu:

- tách taxonomy,
- tạo collection mới,
- sinh landing page phòng ban/khoa,
- map bài cũ sang đúng loại nội dung,
- giữ lại asset thật của bệnh viện.
