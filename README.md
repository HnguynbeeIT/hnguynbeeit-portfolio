# hnguynbeeit-portfolio

Website portfolio cá nhân 3D tương tác của **Nguyễn Ngọc Hà Nguyên (Guyn)** — Nhà sáng lập & Lãnh đạo hệ sinh thái **Hyper Next Generation (HNG)**, xây dựng bằng **Next.js 14**, **Three.js**, **Spline**, **GSAP**, **Framer Motion** và **Tailwind CSS**, hỗ trợ đầy đủ **song ngữ VI / EN** và triển khai tự động trên **Netlify**.

- **Portfolio trực tuyến (Netlify):** [https://hnguynbeeit-portfolio.netlify.app/](https://hnguynbeeit-portfolio.netlify.app/)
- **HNG Portal:** [https://hng-hypernextgenerationgroup.vercel.app/](https://hng-hypernextgenerationgroup.vercel.app/)
- **HNT Ecosystem Hub:** [https://hnt-ecosystem-hub.vercel.app/](https://hnt-ecosystem-hub.vercel.app/)

## Tính năng nổi bật

- **Đồ họa 3D tương tác (Spline & Three.js):** Bàn phím cơ 3D tương tác với khung hiển thị chi tiết kỹ năng tách riêng biệt, tự động ẩn/hiện mượt mà theo vùng cuộn (ScrollTrigger) và không đè lên nội dung.
- **Song ngữ toàn trang (VI / EN):** Chuyển đổi nhanh Tiếng Việt & Tiếng Anh ngay trên thanh điều hướng, đồng bộ toàn bộ section, mô tả 24 phím 3D, dự án, biểu mẫu liên hệ và lưu tự động qua `localStorage`.
- **Typography chuẩn Tiếng Việt:** Bộ font `Be Vietnam Pro` (600–900), `Plus Jakarta Sans` (400–800) và `JetBrains Mono` (500–700) qua `next/font/google` với đầy đủ `subsets: ["latin", "vietnamese"]`.
- **Hệ sinh thái HNG & 6 Dự án thực tế:** Trình bày sơ đồ **HNG** -> **HNT — HnBee Technologies** & **HNM** (**HnBeeStudio** từ 2022, **HnBeeRecordings** cho nghệ sĩ **Guyn**) cùng 6 sản phẩm thực tế: **HNG Portal**, **HNT Ecosystem Hub**, **HnBeeMusic**, **CodeLyrics**, **LyricSync** và **LoveWeb**.
- **Biểu mẫu liên hệ an toàn:** Tích hợp `resend` + `zod` kèm 2 kênh email chính thức (`hnguynbee.hng@gmail.com` và `hnbeestudio@gmail.com`).

## Công nghệ sử dụng (Tech Stack)

- **Frontend:** Next.js 14, React 18, TypeScript, Tailwind CSS, Radix UI, Sass
- **3D & Chuyển động:** Three.js, `@splinetool/react-spline`, GSAP, Framer Motion, Lenis
- **Tương tác & Triển khai:** `resend`, `zod`, `socket.io-client`, Netlify (`netlify.toml`)

## Hướng dẫn cài đặt & khởi chạy

```bash
# 1. Clone repository
git clone https://github.com/HnguynbeeIT/hnguynbeeit-portfolio.git
cd hnguynbeeit-portfolio/3d-portfolio-main

# 2. Cài đặt thư viện & chạy môi trường phát triển
npm install
npm run dev
```

Các lệnh hỗ trợ khác:

```bash
npm run build   # Build bản production (Next.js)
npm run start   # Chạy bản production
npm run lint    # Kiểm tra lint
```

---

## Hệ Sinh Thái HNG, Tác Giả & Bản Quyền (HNG Ecosystem & License)

**hnguynbeeit-portfolio** — Powered by **HNT & HNM** là sản phẩm thuộc hệ sinh thái [HNG — Hyper Next Generation Group](https://hng-hypernextgenerationgroup.vercel.app/):

- **Tập đoàn chủ quản:** [HNG — Hyper Next Generation Group](https://hng-hypernextgenerationgroup.vercel.app/)
- **Công nghệ & Hạ tầng (HNT):** [HNT — HnBee Technologies](https://hnt-ecosystem-hub.vercel.app/) — Kiến trúc hệ thống, phát triển phần mềm & giải pháp công nghệ
- **Âm nhạc & Nội dung (HNM):** [Hyper Next Media](https://hng-hypernextgenerationgroup.vercel.app/) — Quản lý **HnBeeStudio** (2022) & **HnBeeRecordings** (nghệ sĩ **Guyn**)
- **Tác giả:** Nguyễn Ngọc Hà Nguyên (**Guyn**) — `@_hnguynbee.hng_` ([HnguynbeeIT](https://github.com/HnguynbeeIT)) • [Portfolio](https://hnguynbeeit-portfolio.netlify.app/)
- **Hỗ trợ & Liên hệ kỹ thuật:** `hnguynbee.hng@gmail.com` • `hnbeestudio@gmail.com`
- **Giấy phép:** Phát hành dưới giấy phép MIT License © 2026 Nguyễn Ngọc Hà Nguyên — [HNG (Hyper Next Generation Group)](https://hng-hypernextgenerationgroup.vercel.app/).
