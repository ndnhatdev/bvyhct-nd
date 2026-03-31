# Rà soát xung đột và chuẩn hóa tài liệu

## 1. Mục tiêu

Tài liệu này chốt lại sau khi audit chéo toàn bộ bộ docs hiện có, để xác nhận:

- có xung đột ở đâu,
- đã chỉnh gì để thống nhất,
- còn giả định nào cần giữ ý thức khi triển khai.

## 2. Kết luận nhanh

Có `3` nhóm lệch chính đã được xử lý:

1. lệch giữa rule visual card ở tài liệu `05` và quyết định mới ở tài liệu `07`
2. lệch giữa dữ liệu raw crawl và lớp dữ liệu app runtime ở tài liệu `02`, `04` và `08`
3. lệch giữa vai trò của `template/` và app production ở tài liệu rollout/kỹ thuật

Sau khi chỉnh:

- bộ docs đã khớp nhau hơn,
- không còn xung đột blocking nào ở mức định hướng,
- vẫn còn một số quyết định triển khai sẽ phải chốt ở giai đoạn scaffold app và data pipeline.

## 3. Nhóm xung đột số 1: rule visual card

### Trạng thái trước khi chỉnh

Tài liệu `05` còn nhiều chỗ mô tả:

- card vuông mềm,
- radius `16px` đến `24px`,
- counter card bo mềm,
- blog thumbnail bo nhẹ trong homepage.

Trong khi đó tài liệu `07` đã chốt:

- bỏ bo góc card,
- bỏ shadow card,
- dùng hệ `flat card`.

### Cách xử lý

Đã chỉnh tài liệu `05` theo rule cuối:

- `card/panel` trên homepage hiện tại dùng góc vuông,
- `ảnh` mới là phần có thể giữ crop đặc thù theo ngữ cảnh,
- `hero/about` vẫn giữ `pill`,
- ảnh lớn độc lập có thể bo mềm nếu không thuộc card.

## 4. Nhóm xung đột số 2: raw data và app runtime data

### Trạng thái trước khi chỉnh

Một số tài liệu cũ mô tả:

- dùng `content-items.jsonl` trực tiếp làm nguồn nội dung,
- dùng `media-items.jsonl` trực tiếp làm nguồn media cho build.

Trong khi tài liệu `08` đã chốt:

- raw crawl chỉ là nguồn đầu vào,
- app mới phải đọc từ `data/derived`.

### Cách xử lý

Đã chỉnh tài liệu `02` và `04` để thống nhất:

- `benhvienyhoccotruyennd.com/**` là raw source,
- `data/derived/**` là application content layer,
- `apps/web` chỉ đọc dữ liệu đã được chuẩn hóa.

## 5. Nhóm xung đột số 3: vai trò của `template/`

### Trạng thái trước khi chỉnh

Một số mô tả rollout có thể khiến người đọc hiểu rằng:

- tiếp tục patch dần trong `template/`,
- hoặc dựng app production dựa trực tiếp trên snapshot HTML/CSS hiện có.

### Cách xử lý

Đã chốt thống nhất:

- `template/` chỉ là lớp tham chiếu,
- app mới phải nằm trong `apps/web`,
- các chỉnh sửa đang làm trong `template/` hiện chỉ phục vụ audit và bóc tách pattern, không phải đích deploy cuối.

## 6. Những gì đã được thống nhất sau chuẩn hóa

1. `docs/` là nơi chốt quyết định, không phải source runtime
2. `benhvienyhoccotruyennd.com/` là raw crawl, không sửa tay
3. `template/` là reference, không phải app production
4. `apps/web/` là app mới sẽ deploy
5. `data/derived/` là lớp dữ liệu app dùng
6. homepage hiện tại dùng `flat card`, không bo góc card
7. `hero/about` vẫn được phép giữ crop ảnh `pill/capsule`
8. redirect và SEO là hạng mục bắt buộc, không phải bổ sung sau

## 7. Những gì vẫn cần chốt ở giai đoạn triển khai

1. schema chính xác của `data/derived`
2. bộ route cuối cho từng nhóm `tin tức`, `thông báo`, `công khai`, `thông tin thuốc`
3. shortlist ảnh thật sẽ dùng cho hero/about/news/contact
4. bộ icon và ornament cổ truyền thành phẩm
5. chiến lược update nội dung sau launch:
   - rebuild theo đợt
   - hay thêm CMS/headless admin về sau

## 8. Kết luận

Bộ tài liệu hiện tại đã đủ để chuyển sang giai đoạn scaffold và thực thi.

Điểm quan trọng là:

- không đọc raw data trực tiếp trong app,
- không tiếp tục xem `template/` là source production,
- giữ một quyết định visual thống nhất cho homepage hiện tại.
