# Glovie – Website (bản song ngữ Việt–Anh)

Website tĩnh, chạy bằng GitHub Pages tại https://www.glovie.net

- Trang: `index.html`, `soatxetthue.html`, `giaodichlienket.html`, `toiuuthue.html`, `tvtthuongxuyen.html`, `familytrack.html`, `investorhub.html`, `ve-glovie.html`, `404.html`
- Giao diện & nội dung: `assets/` (CSS, JavaScript, nội dung đa ngôn ngữ, hình ảnh)
- Liên hệ: nút gọi điện và gửi email (không có biểu mẫu, không cần máy chủ).
- `CNAME`: tên miền riêng. `.nojekyll`: tắt Jekyll.
- GitHub Pages không dùng `.htaccess` / `_headers`: header bảo mật nằm trong thẻ meta CSP của từng trang; chuyển `glovie.net` → `www` và HTTPS do GitHub Pages xử lý (Settings → Pages → Enforce HTTPS).
