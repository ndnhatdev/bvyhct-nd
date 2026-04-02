# Launch runbook

Tài liệu này chốt phần repo-side của `2.10 Launch` và chỉ rõ những bước nào làm được ngay trong repo, bước nào cần hạ tầng ngoài repo.

## 1. Trạng thái hiện tại

Đã sẵn sàng trong repo:

- canonical và metadata dùng `SITE_URL`
- `robots.ts` hỗ trợ `SEO_NOINDEX=1` cho staging
- `sitemap.ts` chỉ sinh sitemap khi index được phép
- redirect production đã được load từ `data/derived/redirects.json`
- có script backup cho `data/derived`, redirect map và launch config

Chưa thể hoàn tất chỉ với repo hiện tại:

- deploy staging thật
- UAT trên staging thật
- deploy production thật
- theo dõi lỗi sau launch thật

Lý do: chưa có cấu hình nền tảng deploy, chưa có credentials, chưa có domain/DNS/hạ tầng staging được khai báo trong repo.

## 2. Biến môi trường launch

### Production

Xem `apps/web/.env.production.example`

```env
SITE_ENV=production
SITE_URL=https://benhvienyhoccotruyennd.com
SEO_NOINDEX=0
```

### Staging

Xem `apps/web/.env.staging.example`

```env
SITE_ENV=staging
SITE_URL=https://staging.benhvienyhoccotruyennd.com
SEO_NOINDEX=1
```

## 3. Canonical / robots / sitemap policy cuối

- production dùng `SITE_URL=https://benhvienyhoccotruyennd.com`
- staging phải có `SEO_NOINDEX=1`
- staging không sinh sitemap indexable
- production sinh `robots.txt` cho phép crawl và trỏ đến sitemap production

## 4. Backup trước launch

Chạy:

```bash
python scripts/release/create-launch-backup.py
```

Script sẽ backup:

- `data/derived/*.json`
- `data/derived/_reports/app-data-boundary.json`
- `scripts/content/config/overrides.json`
- `apps/web/next.config.ts`
- env examples
- docs launch/checklist liên quan
- build manifests quan trọng nếu đã build

Output nằm tại:

- `backups/launch/launch-backup-<timestamp>.zip`
- `backups/launch/launch-backup-<timestamp>.json`

## 5. Quy trình staging

### Trước deploy

1. Build sạch:

```bash
npm run lint
npm run typecheck
npm run build
```

2. Regenerate data:

```bash
python scripts/content/generate-derived-data.py
python scripts/content/check-app-data-boundary.py
```

3. Tạo backup launch.

### Deploy staging

Điều kiện bắt buộc:

- có platform staging thực tế
- có domain/subdomain staging
- có cách inject env vars production/staging

Biến môi trường staging tối thiểu:

- `SITE_ENV=staging`
- `SITE_URL=https://staging.benhvienyhoccotruyennd.com`
- `SEO_NOINDEX=1`

### UAT tối thiểu trên staging

- homepage
- giới thiệu
- chuyên khoa
- tin tức
- thông báo
- công khai
- thông tin thuốc
- thư viện ảnh
- liên hệ
- 5 redirect legacy đại diện
- 5 bài có attachment đại diện
- `robots.txt`
- `sitemap.xml`
- metadata trên route hub + detail đại diện

## 6. Quy trình production

Chỉ thực hiện sau khi staging UAT pass.

Biến môi trường production tối thiểu:

- `SITE_ENV=production`
- `SITE_URL=https://benhvienyhoccotruyennd.com`
- `SEO_NOINDEX=0`

Checklist cutover production:

1. xác nhận backup launch mới nhất đã tạo
2. xác nhận redirect map mới nhất đã generate
3. xác nhận sitemap/robots/canonical dùng domain production
4. deploy production
5. smoke test lại 10 route chính
6. smoke test lại redirect legacy quan trọng nhất

## 7. Theo dõi sau launch

Trong 24h đầu cần theo dõi tối thiểu:

- 404 mới phát sinh
- redirect loop
- attachment hỏng
- ảnh không render
- metadata route detail
- crawlability của `robots.txt` và `sitemap.xml`

## 8. Kết luận

Repo hiện đã ở trạng thái **launch-ready trong phạm vi source code**.

Phần còn lại cần thông tin ngoài repo để hoàn tất thực tế:

- platform deploy staging/production
- credential deploy
- cấu hình DNS/domain
- người phê duyệt UAT staging
