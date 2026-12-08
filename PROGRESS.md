# Tiến độ: TIT Agency MVP

Đã lên production 08/12/2026 (làm trên `feat/tit-agency-mvp`, đã fast-forward vào `main`). Đặc tả gốc: gói `TIT_Web_Handoff` (4 file .md + Brand Book PDF).

## Baseline / rollback
- Production trước khi làm: commit `e72f3fa`, deployment `dpl_4jsJtz8S7xxeaXxPQpXuE7puEcRn`.
- Vercel project `thanh-it-2026`; merge/push `main` là deploy production.

## Cấu trúc
HTML tĩnh, không có build. `assets/site.css` và `assets/site.js` dùng chung.
Trang: `index.html`, `tit-agency/index.html`, `tit-agency/coaching-ai.html`, `tit-agency/marketing-online.html`.
Header, footer và khối liên hệ lặp ở từng file: sửa thì sửa đủ 4 trang.

## Đã chốt
- Chủ dự án đã duyệt Preview và cho phép đưa lên production (08/12/2026).
- Nút "Đặt lịch" dẫn tới khối liên hệ (Zalo, điện thoại, Facebook). Không có form, không thu dữ liệu.
- Không công bố giá, không thêm testimonial/số liệu mới.

## Trạng thái
- [x] Trang chủ, 3 trang Agency, menu mobile, sitemap, robots
- [x] Kiểm thử local 360/390/768/1280/1440
- [x] Kiểm thử Preview (commit `533d10f`, 08/12/2026): 0 lỗi
  https://thanh-it-2026-git-feat-tit-agency-mvp-taoanhdongnhat.vercel.app (cần đăng nhập Vercel)
- [x] Production `137ac26` (`dpl_2pmnnWRPi3KoJeZYBLusuLhzMFMt`), kiểm thử www.thanhit-tools.com: 0 lỗi
- [ ] Chủ dự án bấm thử Zalo và gọi điện trên điện thoại thật

## Đợt 2: chức danh + video giới thiệu (nhánh `feat/intro-video`)
- Chức danh: Trưởng phòng Marketing Louis Group.
- Video `assets/tit-intro-v1.mp4` đặt cạnh mục "Về tôi" và ở đầu `/tit-agency`. Đổi video thì đổi tên file (cache 1 năm).
- Chủ dự án đã duyệt Preview (`57ea119`) và cho phép đưa lên production. Bản trước đợt này: `e01854a` (`dpl_7Qc8HRkUnmqRrxnnwwD3BEBmNDiM`).

## Backlog
- Xin file vector (SVG) logo TIT; đang dùng PNG 1200×279 trích từ Brand Book.
- Ảnh OG riêng 1200×630 cho trang Agency (đang dùng `thanh-hero.jpg`).
- Lỗi có sẵn: nhãn "PR" (`.ico.pr`) trùng class với thẻ prompt nên bị ẩn khi lọc prompt.
- Xác nhận link YouTube `@laoticapybara` ở khối liên hệ.
- Kiểm tra ảnh xem trước khi chia sẻ link lên Facebook/Zalo; đo Lighthouse và độ tương phản.
- Tracking, portfolio/case được phép đăng, blog.
