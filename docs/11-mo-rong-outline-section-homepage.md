# Mở rộng outline section homepage

## 1. Mục tiêu

Tài liệu này chốt lại câu hỏi:

- homepage hiện tại có đang quá ít section hay không,
- với dữ liệu crawl đang có thì có thể bổ sung thêm section nào,
- section nào làm được ngay,
- section nào chỉ nên làm khi có biên tập nội dung mới,
- thứ tự sắp xếp nào hợp lý nhất để homepage nhiều hơn nhưng không rối.

## 2. Kết luận nhanh

Có.

Homepage hiện tại với `10` section là đủ để dựng một bản khung, nhưng còn thiếu các lớp nội dung tạo cảm giác:

- bệnh viện có bề dày,
- có bản sắc YHCT rõ hơn,
- có chiều sâu tin cậy,
- có nhiều điểm chạm thực dụng cho người bệnh.

Với dữ liệu crawl hiện có, có thể mở rộng homepage lên khoảng `14` section theo cách an toàn.

Các nhóm có thể bổ sung mạnh nhất là:

1. `Mốc son - phần thưởng cao quý`
2. `Phương pháp điều trị YHCT nổi bật`
3. `Hướng dẫn người bệnh / danh mục giá`
4. `Thông tin thuốc / cảnh báo thuốc`
5. `Thư viện ảnh hoạt động`

Tuy nhiên cần chốt rõ:

- `phần thưởng cao quý` làm được ngay,
- `thông tin thuốc` làm được ngay,
- `thư viện ảnh hoạt động` làm được ngay,
- `hướng dẫn người bệnh / danh mục giá` làm được ngay nếu biên tập block tốt,
- `bài thuốc` chưa đủ mạnh để làm thành feed section riêng từ raw crawl hiện tại.

## 3. Cơ sở dữ liệu hiện có

Từ dữ liệu crawl chuẩn hóa hiện tại:

- `278` content items
- `987` media items

Phân bố nhóm nội dung chính:

- `248` bài thuộc nhóm `Tin tức`
- `18` bài thuộc nhóm `Thông tin thuốc`
- `17` bài thuộc nhóm `Hoạt động`
- `10` bài thuộc nhóm `Hình ảnh`
- `3` bài thuộc nhóm `Giới thiệu`
- `1` bài thuộc nhóm `Cơ cấu - Tổ chức`

Những nhóm này cho thấy:

- phần feed tin tức là rất dày,
- phần thuốc đủ mạnh để tách riêng,
- phần ảnh hoạt động đủ để tạo gallery preview,
- phần giới thiệu tuy ít bài nhưng lại là nhóm chiến lược vì có `Lời giới thiệu`, `Lịch sử hình thành và phát triển`, `Những phần thưởng cao quý`.

## 4. Đánh giá khả năng thêm section

## 4.1 Section có thể làm ngay từ dữ liệu hiện có

### A. Mốc son - phần thưởng cao quý

Nguồn dữ liệu:

- bài `Những phần thưởng cao quý`
- bài `Lịch sử hình thành và phát triển`
- các bài hoạt động/kỷ niệm `60 năm`, `78 năm`, hội thi, đón tiếp đoàn

Kết luận:

- đủ cơ sở để làm section `tin cậy thương hiệu`
- không nên làm kiểu feed dài
- nên làm kiểu `timeline ngắn + badge/huy hiệu + 1 CTA`

### B. Thông tin thuốc - cảnh báo thuốc

Nguồn dữ liệu:

- `18` bài thuộc nhóm `Thông tin thuốc`
- tiêu đề đủ rõ cho các nhóm `thu hồi thuốc`, `cảnh báo thuốc giả`, `bản tin thông tin thuốc`

Kết luận:

- đây là section rất nên thêm
- nó giúp homepage có chiều sâu chuyên môn thật
- cũng giúp website khác rõ so với template bệnh viện generic

### C. Thư viện ảnh hoạt động

Nguồn dữ liệu:

- `10` bài nhóm `Hình ảnh`
- nhiều bài giao cắt với `Hoạt động`
- media library có `601` ảnh JPEG và `54` ảnh PNG trong `media-items.jsonl`

Kết luận:

- đủ mạnh để làm section preview gallery
- nên dùng dạng masonry nhẹ hoặc grid 4-6 ảnh
- đây là section rất tốt để thay cho phần testimonial demo

### D. Hướng dẫn người bệnh / danh mục giá

Nguồn dữ liệu:

- bài `Danh mục giá dịch vụ khám bệnh, chữa bệnh`
- các bài liên quan `cơ sở khám chữa bệnh`, `hướng dẫn`, công bố điều kiện hoạt động

Kết luận:

- đủ để làm section tiện ích cho người bệnh
- nên thể hiện bằng `3` đến `4` khối truy cập nhanh, không nên biến thành bảng dài ngay trên homepage

## 4.2 Section làm được nếu biên tập lại nội dung

### E. Phương pháp điều trị YHCT nổi bật

Nguồn dữ liệu hiện tại:

- có tín hiệu trong nội dung và hình ảnh về `châm cứu`, `bấm huyệt`, hoạt động YHCT
- có bối cảnh thương hiệu bệnh viện Y học cổ truyền

Điểm yếu:

- chưa có một cụm bài viết feed rõ ràng kiểu `bài điều trị`, `kỹ thuật`, `liệu pháp`
- chưa có taxonomy riêng cho `phương pháp điều trị`

Kết luận:

- vẫn nên có section này trên homepage
- nhưng nên làm kiểu `curated static section`
- nghĩa là dùng `3` đến `6` block giới thiệu biên tập tay, không kéo feed tự động từ raw crawl

## 4.3 Section chưa nên làm ngay từ dữ liệu crawl

### F. Bài thuốc / phương thang cổ truyền

Kỳ vọng:

- section này nghe đúng tinh thần YHCT
- về mặt thương hiệu rất hấp dẫn

Nhưng dữ liệu raw hiện tại chưa đủ:

- chưa thấy cụm bài feed riêng về `bài thuốc`
- chưa có thư viện bài viết đều đặn về `thảo dược`, `phương thang`, `toa thuốc`
- những chỗ có từ khóa `vị thuốc cổ truyền` hiện chủ yếu nằm trong bài mua sắm/đấu thầu, không phải nội dung chuyên môn cho người bệnh

Kết luận:

- chưa nên dựng thành section feed độc lập ở giai đoạn 1
- nếu rất muốn xuất hiện trên homepage, chỉ nên làm dưới dạng `1` block biên tập trong section `Phương pháp điều trị YHCT`
- section `Bài thuốc` riêng chỉ nên mở ở giai đoạn 2 khi có thêm nội dung biên tập mới

## 5. Nguyên tắc sắp xếp section mới

Khi tăng số section, homepage cần giữ đúng nhịp đọc:

1. mở đầu bằng định vị và niềm tin
2. đưa người dùng vào các đường dẫn quan trọng
3. giới thiệu năng lực chuyên môn
4. mới đến các khối thông tin chuyên sâu
5. kết bằng hỗ trợ người bệnh và liên hệ

Không nên:

- đưa quá nhiều feed tin tức lên nửa trên trang,
- đẩy các section hành chính/công khai lên quá cao,
- xếp `gallery`, `news`, `drug info` liền nhau mà không có nhịp nghỉ,
- làm homepage thành danh sách module rời rạc.

## 6. Outline homepage mở rộng đề xuất

Khuyến nghị tăng từ `10` lên `14` section.

## 6.1 Outline theo thứ tự final

1. `Hero`
   Định vị bệnh viện, CTA liên hệ, CTA xem chuyên khoa, hình ảnh YHCT thật.

2. `Tiện ích nhanh`
   Hotline, đăng ký khám, danh mục giá, hướng dẫn người bệnh.

3. `Giới thiệu ngắn + lịch sử`
   Dùng collage hình ảnh thật, nối với câu chuyện bệnh viện.

4. `Mốc son - phần thưởng cao quý`
   Section mới.
   Dùng timeline ngắn, badge, con số cột mốc, CTA sang trang giới thiệu.

5. `Phương pháp điều trị YHCT nổi bật`
   Section mới.
   Curated block: châm cứu, xoa bóp bấm huyệt, phục hồi chức năng, điều trị kết hợp.

6. `Chuyên khoa & phòng ban`
   Giữ logic services grid nhưng đổi hoàn toàn nội dung demo.

7. `CTA đăng ký khám / liên hệ nhanh`
   Giữ role của CTA band trong template để tạo nhịp nghỉ mạnh.

8. `Quy trình khám chữa bệnh`
   Step-based, icon rõ, tối giản.

9. `Hướng dẫn người bệnh / danh mục giá`
   Section mới.
   Dạng card điều hướng thay vì bảng dài.

10. `Thông tin thuốc / cảnh báo thuốc`
    Section mới.
    Dạng list `3` hoặc `4` bài mới nhất, có nhãn cảnh báo rõ.

11. `Thư viện ảnh hoạt động`
    Section mới.
    Dạng grid preview, dẫn sang thư viện ảnh đầy đủ.

12. `Tin tức & thông báo nổi bật`
    Feed nội dung chính của bệnh viện.
    Có thể dùng tab hoặc chia 2 cột `Tin bệnh viện` và `Thông báo`.

13. `FAQ / giải đáp nhanh`
    Tập trung vào câu hỏi người bệnh thật.

14. `Liên hệ - bản đồ - hỗ trợ`
    Form, hotline, địa chỉ, giờ làm việc, bản đồ.

## 6.2 Vì sao thứ tự này hợp lý

- `1` đến `4` xây niềm tin và bản sắc
- `5` đến `8` đi vào năng lực chuyên môn và hành trình khám chữa bệnh
- `9` đến `12` mở các lớp thông tin thực dụng và cập nhật
- `13` đến `14` xử lý chuyển đổi cuối trang

Đây là nhịp tốt hơn so với việc dồn `news`, `gallery`, `faq`, `contact` nối đuôi quá sớm như một homepage demo thông thường.

## 7. Mapping từ homepage cũ sang homepage mở rộng

| Homepage khung hiện tại | Hướng xử lý mới |
|---|---|
| Hero | Giữ |
| Highlight / CTA cards | Đổi thành `Tiện ích nhanh` |
| About collage | Giữ, đổi nội dung |
| Services | Giữ, đổi thành `Chuyên khoa & phòng ban` |
| Appointment CTA | Giữ vai trò nhịp CTA |
| Process | Giữ, đổi copy |
| FAQ + image + counters | Giữ nhưng dời xuống thấp hơn |
| Testimonial | Bỏ role testimonial demo, thay bằng `Mốc son - phần thưởng cao quý` hoặc `Thư viện ảnh hoạt động` |
| Blog / news | Giữ nhưng nên tách rõ `Tin tức` với `Thông tin thuốc` |
| Contact form | Giữ |

Section bổ sung thêm so với khung cũ:

1. `Mốc son - phần thưởng cao quý`
2. `Phương pháp điều trị YHCT nổi bật`
3. `Hướng dẫn người bệnh / danh mục giá`
4. `Thông tin thuốc / cảnh báo thuốc`
5. `Thư viện ảnh hoạt động`

## 8. Mức độ sẵn sàng theo section

| Section đề xuất | Mức sẵn sàng | Ghi chú |
|---|---|---|
| Hero | Cao | đủ dữ liệu và ảnh thật để dựng |
| Tiện ích nhanh | Cao | chủ yếu là block điều hướng |
| Giới thiệu ngắn + lịch sử | Cao | có nguồn từ nhóm `Giới thiệu` |
| Mốc son - phần thưởng cao quý | Cao | có nguồn cốt lõi, chỉ cần biên tập lại |
| Phương pháp điều trị YHCT nổi bật | Trung bình | cần biên tập curated, không nên feed tự động |
| Chuyên khoa & phòng ban | Trung bình | cần dựng page khung cho nhiều đơn vị |
| CTA đăng ký khám | Cao | section copy-driven |
| Quy trình khám chữa bệnh | Cao | section biên tập mới |
| Hướng dẫn người bệnh / danh mục giá | Cao | đủ dữ liệu để dẫn hướng |
| Thông tin thuốc / cảnh báo thuốc | Cao | đủ dữ liệu feed |
| Thư viện ảnh hoạt động | Cao | đủ dữ liệu ảnh |
| Tin tức & thông báo nổi bật | Cao | nguồn bài rất dày |
| FAQ / giải đáp nhanh | Trung bình | cần biên tập câu hỏi thật |
| Liên hệ - bản đồ - hỗ trợ | Cao | có thể dựng ngay |

## 9. Chốt triển khai

Phương án tốt nhất hiện tại không phải là giữ homepage `10` section như demo, cũng không phải thêm section vô hạn.

Mức hợp lý nhất cho dự án này là:

- homepage `14` section,
- trong đó `5` section là phần mở rộng mới,
- `4` section dùng dữ liệu thật mạnh ngay,
- `1` section YHCT cần biên tập curated,
- `Bài thuốc` chưa tách thành section riêng ở giai đoạn 1.

## 10. Hành động tiếp theo nên làm ngay

1. Chốt outline `14` section này làm chuẩn homepage mới.
2. Shortlist content thật cho `Mốc son`, `Thông tin thuốc`, `Gallery`, `Danh mục giá`.
3. Chốt `Phương pháp điều trị YHCT nổi bật` là section curated, không feed tự động.
4. Không mở section `Bài thuốc` riêng cho đến khi có kho nội dung chuyên môn đủ dày.
