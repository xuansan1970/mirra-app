# MIRRA — Self-Discovery Web App / PWA

Ứng dụng thương mại hoàn chỉnh gồm 4 trải nghiệm khám phá bản thân (**Polarity · MindMirror · FirstGlance · MindAge**), ghép đôi đo độ hợp (**Match**), lưu hồ sơ (**SQLite**), phân tích sâu bằng **Google Gemini 2.5 Flash** và thu tiền qua **Stripe (USD)** + **PayOS VietQR (VND)**.

## Chạy trên máy (1 lệnh)
```bash
./start.sh
```
Mở trình duyệt tại `http://localhost:8000` (hoặc cài trực tiếp ra màn hình chính iPhone qua Safari → Chia sẻ → Thêm vào MH chính).

## Kích hoạt AI thật & Cổng thanh toán thật
Mở file `.env` ở thư mục gốc và điền key:
- `GEMINI_API_KEY`: Kích hoạt phân tích AI Gemini 2.5 Flash (có cả phân tích ảnh FirstGlance).
- `STRIPE_SECRET_KEY` + `STRIPE_WEBHOOK_SECRET`: Thu tiền quốc tế (USD / Apple Pay / Card).
- `PAYOS_CLIENT_ID` + `PAYOS_API_KEY` + `PAYOS_CHECKSUM_KEY`: Tạo mã VietQR tự động đối soát cho thị trường Việt Nam.

Khi chưa điền key, hệ thống tự chạy mượt ở chế độ **Sandbox + Core Engine** để trải nghiệm trọn luồng mà không mất phí.
