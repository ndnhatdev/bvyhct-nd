# data/derived

Đây là application content layer của dự án.

## Mục đích

- tách app runtime khỏi raw crawl trong `benhvienyhoccotruyennd.com/`
- cung cấp shape dữ liệu ổn định cho `apps/web` ở giai đoạn tiếp theo
- khóa các quyết định IA, routing, redirect, visual baseline ở mức dữ liệu

## File chính

- `site-config.json`
- `navigation.json`
- `homepage.json`
  contract homepage hiện tại gồm `14` section và có `deliveryMode` để phân biệt `feed`, `curated`, `hybrid`
- `pages.json`
- `posts.json`
- `categories.json`
- `redirects.json`
- `media-manifest.json`
- `asset-shortlists.json`
- `visual-guidelines.json`

## Schema

Các schema contract nằm trong `schemas/`.

## Script liên quan

- `scripts/content/generate-derived-data.py`
- `scripts/content/check-app-data-boundary.py`

## Nguyên tắc

- không sửa tay raw crawl trong `benhvienyhoccotruyennd.com/`
- app tương lai chỉ đọc từ `data/derived/`
- thay đổi rule migrate phải cập nhật generator và chạy sinh lại dữ liệu
