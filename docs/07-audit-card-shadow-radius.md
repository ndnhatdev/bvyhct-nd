# Audit card homepage Medipro

## 1. Mục tiêu audit

Điều chỉnh homepage trong `template/site-home.html` theo đúng yêu cầu:

- bỏ đổ bóng cho card,
- bỏ bo góc cho card,
- vẫn bám sát cấu trúc section của Medipro,
- không đụng vào crop ảnh `pill/capsule` ở hero và about.

## 2. Kết luận nhanh

Theme Medipro gốc đang thiên về card mềm:

- nhiều panel có radius ở layer widget/plugin,
- blog card và testimonial card vẫn mang cảm giác mềm,
- FAQ accordion và contact panel chưa đủ phẳng nếu chuyển sang ngôn ngữ giao diện nghiêm, chắc, bám bệnh viện công.

Với yêu cầu hiện tại, hướng chỉnh đúng là:

- giữ layout và flow section của Medipro,
- chỉ siết treatment card,
- chuyển từ ngôn ngữ `rounded + soft` sang `flat + straight edge`.

## 3. Nhóm card đã rà soát

Homepage hiện có `10` section, trong đó các nhóm card cần can thiệp trực tiếp là:

1. Section 2: highlight / CTA cards
2. Section 4: services cards
3. Section 7: counter cards và FAQ accordion
4. Section 8: testimonial cards
5. Section 9: blog/news cards
6. Section 10: contact panels

Các khối ảnh hero/about không được đưa vào nhóm này vì đó là treatment hình chủ đạo của Medipro.

## 4. Các vấn đề visual trước khi chỉnh

- card treatment chưa thống nhất, có khối vuông nhưng vẫn mang cảm giác mềm,
- các cụm card chưa đủ dứt khoát để phù hợp với hướng bệnh viện cổ truyền Việt Nam,
- nếu tiếp tục thêm ornament cổ truyền vào khi card còn bo góc nhiều, tổng thể sẽ bị lệch ngữ pháp hình khối,
- phần card blog/testimonial/contact chưa có rule riêng để khóa radius và shadow về một chuẩn chung.

## 5. Triển khai đã thực hiện

Đã thêm stylesheet override riêng:

- [home-audit-overrides.css](D:/projects/internal/bvyhct-nd/template/home-audit-overrides.css)

Đã nối file này vào homepage:

- [site-home.html](D:/projects/internal/bvyhct-nd/template/site-home.html)

Rule triển khai:

- `border-radius: 0 !important` cho các card/panel chính
- `box-shadow: none !important` cho card thường và hover state
- thêm viền mảnh để thay cảm giác tách lớp do shadow/radius trước đó tạo ra
- không chạm vào ảnh pill ở hero/about

## 6. Phạm vi selector đang tác động

- highlight cards
- services cards
- FAQ accordion
- testimonial slider card
- news/blog cards
- contact panels
- counter cards

## 7. Cải thiện đạt được

- visual gọn hơn, cứng hơn, bám định hướng bệnh viện hơn
- card system đồng nhất hơn giữa các section
- dễ triển khai tiếp bộ ornament `trống đồng`, `sen`, `âm dương` mà không bị xung đột với style bo mềm cũ
- vẫn giữ nguyên cấu trúc layout Medipro, không phá section order hay component flow

## 8. Việc nên làm tiếp theo

1. thay nội dung demo bằng content thật từ dữ liệu crawl
2. thay asset nền demo bằng ornament cổ truyền
3. chuẩn hóa tiếp button, input và badge theo cùng một visual grammar
4. nếu chốt hướng `flat card`, nên áp rule này đồng bộ cho các page con sau homepage
