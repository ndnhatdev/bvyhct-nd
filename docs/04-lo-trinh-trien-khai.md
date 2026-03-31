# Lộ trình triển khai

## 1. Mục tiêu của lộ trình

Tài liệu này biến phần phân tích thành đầu việc thực thi theo thứ tự hợp lý, để đội dự án có thể bắt đầu build mà không bị sa vào chỉnh giao diện trước khi giải quyết dữ liệu.

## 2. Thứ tự ưu tiên đúng

1. Chốt kiến trúc nội dung
2. Chốt content model và rule migrate
3. Chốt sitemap và homepage mới
4. Chốt visual direction
5. Dựng theme mới trên khung Medipro
6. Nạp dữ liệu cũ
7. Thay icon, ảnh, ornament
8. QA nội dung, điều hướng, responsive

Nếu đảo thứ tự, team sẽ dễ gặp tình huống:

- homepage đẹp nhưng không biết đổ data gì vào,
- taxonomy mới không khớp với block giao diện,
- phát sinh nhiều patch thủ công sau khi import nội dung.

## 3. Giai đoạn 1: Chốt nền dữ liệu

## 3.1 Việc cần làm

- xác nhận folder dữ liệu chính thức là `D:\projects\internal\bvyhct-nd\benhvienyhoccotruyennd.com`
- dùng `content-items.jsonl` làm nguồn nội dung đầu vào ban đầu
- dùng `media-items.jsonl` và `assets/` làm nguồn media ban đầu
- tạo bảng mapping category cũ sang content type mới
- sinh lớp `data/derived` để app mới dùng

## 3.2 Đầu ra cần có

- bảng phân loại bài viết
- danh sách trang tĩnh
- danh sách phòng ban/khoa cần tạo page
- danh sách redirect cũ sang mới

## 4. Giai đoạn 2: Chốt sản phẩm thông tin

## 4.1 Việc cần làm

- chốt menu chính
- chốt sitemap mới
- chốt cấu trúc homepage
- chốt block nào dùng dữ liệu thật, block nào bỏ

## 4.2 Block nên giữ từ Medipro

- header sticky
- hero
- about
- card grid
- blog/news grid
- contact block
- footer

## 4.3 Block nên bỏ hoặc thay mạnh

- services demo theo chuyên khoa quốc tế
- testimonial demo
- team demo
- booking flow demo nếu không có hệ thống thật

## 5. Giai đoạn 3: Việt hóa giao diện

## 5.1 Việc cần làm

- thay ảnh demo bằng ảnh thật của bệnh viện
- thiết kế bộ icon mới
- tạo ornamental assets theo trống đồng, sen, âm dương, kim châm, thảo dược
- đổi palette và tinh chỉnh typography

## 5.2 Đầu ra cần có

- style guide ngắn
- bộ icon SVG hoặc PNG thống nhất
- bộ background motif
- danh sách ảnh hero/about/news/gallery đã chọn

## 6. Giai đoạn 4: Dựng giao diện và tích hợp dữ liệu

## 6.1 Việc cần làm

- scaffold app mới trong `apps/web`
- dựng layout mới dựa trên Medipro
- thay toàn bộ nội dung demo bằng nội dung thật
- nạp dữ liệu từ `data/derived` vào route và component đúng loại
- tạo trang detail cho bài viết, gallery, thông tin thuốc, phòng ban

## 6.2 Quy tắc khi tích hợp

- không để sót text demo tiếng Anh,
- không để icon sai chuyên ngành,
- không để ảnh stock lẫn với ảnh thật bệnh viện,
- không để link placeholder quay về `/`,
- không để component runtime đọc trực tiếp từ raw crawl folder,
- không dựng app production ngay trong `template/`.

## 7. Giai đoạn 5: QA và bàn giao

## 7.1 Checklist bắt buộc

- menu hoạt động đúng desktop và mobile
- homepage kéo đúng dữ liệu thật
- các bài cũ mở đúng URL mới hoặc được redirect
- PDF và file đính kèm tải được
- ảnh hiển thị đúng crop và không vỡ
- các trang chuyên khoa/phòng ban có nội dung tối thiểu
- các section không còn text demo Medipro
- tốc độ tải trang chấp nhận được

## 7.2 Kiểm thử nội dung

- spot-check ít nhất `30` bài đại diện
- spot-check ít nhất `20` file đính kèm
- kiểm thử mỗi nhóm nội dung ít nhất `1` category
- đối chiếu homepage mới với dữ liệu crawl cũ

## 8. Deliverable cuối

## 8.1 Deliverable sản phẩm

- website mới hoàn chỉnh trên nền Medipro đã Việt hóa
- dữ liệu cũ được migrate sang cấu trúc mới
- thư viện ảnh và file đính kèm hoạt động
- trang homepage, listing, detail, contact, about, department hoàn chỉnh

## 8.2 Deliverable tài liệu

- tài liệu dự án trong `docs/`
- bảng mapping nội dung
- bộ icon/asset thiết kế
- checklist QA

## 9. Rủi ro cần lưu ý

- dữ liệu cũ có thể thiếu metadata cho một số bài hoặc ảnh
- nhiều nội dung `Tin tức` cần phân loại lại bằng rule hoặc rà soát tay
- một số phòng ban/khoa chưa có trang nguồn thật, cần biên tập bổ sung
- file đính kèm cũ có thể có tên file xấu hoặc khó đọc, cần chuẩn hóa hiển thị

## 10. Kết luận hành động

Thứ tự làm việc khuyến nghị cho sprint đầu:

1. Chốt sitemap mới.
2. Chốt rule phân loại nội dung.
3. Chốt homepage mapping trên Medipro.
4. Chốt visual direction cổ truyền Việt Nam.
5. Bắt đầu dựng site mới.

Nếu cần triển khai tiếp ngay sau bộ docs này, bước kế tiếp hợp lý nhất là tôi tạo thêm:

- một bảng mapping dữ liệu chi tiết,
- một sitemap mới ở mức page-by-page,
- hoặc một khung homepage mới dựa trên `template/site-home.html`.
