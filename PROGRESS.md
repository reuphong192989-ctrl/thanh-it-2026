# Tiến độ: TIT Agency MVP

Nhánh `feat/tit-agency-mvp`. Đặc tả gốc: gói `TIT_Web_Handoff` (4 file .md + Brand Book PDF).

## Baseline / rollback
- Production trước khi làm: commit `e72f3fa`, deployment `dpl_4jsJtz8S7xxeaXxPQpXuE7puEcRn`.
- Vercel project `thanh-it-2026`; merge/push `main` là deploy production.

## Cấu trúc
HTML tĩnh, không có build. `assets/site.css` và `assets/site.js` dùng chung.
Trang: `index.html`, `tit-agency/index.html`, `tit-agency/coaching-ai.html`, `tit-agency/marketing-online.html`.
Header, footer và khối liên hệ lặp ở từng file: sửa thì sửa đủ 4 trang.

## Đã chốt
- Chủ dự án chỉ cho phép làm tới Preview. Chưa được deploy production.
- Nút "Đặt lịch" dẫn tới khối liên hệ (Zalo, điện thoại, Facebook). Không có form, không thu dữ liệu.
- Không công bố giá, không thêm testimonial/số liệu mới.

## Trạng thái
- [x] Trang chủ, 3 trang Agency, menu mobile, sitemap, robots
- [x] Kiểm thử local 360/390/768/1280/1440
- [x] Kiểm thử Preview (commit `533d10f`, 08/12/2026): 0 lỗi
  https://thanh-it-2026-git-feat-tit-agency-mvp-taoanhdongnhat.vercel.app (cần đăng nhập Vercel)
- [ ] Chủ dự án duyệt, rồi mới merge vào `main`

## Backlog
- Xin file vector (SVG) logo TIT; đang dùng PNG 1200×279 trích từ Brand Book.
- Ảnh OG riêng 1200×630 cho trang Agency (đang dùng `thanh-hero.jpg`).
- Lỗi có sẵn: nhãn "PR" (`.ico.pr`) trùng class với thẻ prompt nên bị ẩn khi lọc prompt.
- Xác nhận link YouTube `@laoticapybara` ở khối liên hệ.
- `og:image` trỏ domain production; kiểm tra lại preview link sau khi lên production.
- Tracking, portfolio/case được phép đăng, blog.
