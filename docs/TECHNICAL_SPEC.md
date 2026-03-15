# Đặc tả Kỹ thuật (Technical Specification)

## 1. Stack công nghệ
- **Frontend:** React 19, Tailwind CSS 3.x.
- **Animation:** Framer Motion (Slide-in, Fade-in).
- **Icons:** Lucide-React.

## 2. Logic Hiển thị Hero
- **Background:** `#0f172a` (Single Color) giúp tối ưu hiệu năng render và tạo sự đồng nhất.
- **Image Scaling:** Sử dụng `object-contain` trong container linh hoạt để đảm bảo ảnh Infographic hiển thị 100% trên mọi kích thước màn hình mà không mất chi tiết.
- **Full Bleed:** `min-h-screen` kết hợp `flex-col justify-between`.

## 3. Tích hợp Webhook
- **URL:** `https://us-central1-zenleads-ai.cloudfunctions.net/publicWebhook/MnFrL3LOMIWT1hmu3Arj`
- **Method:** POST
- **Payload:** Bao gồm Họ tên, Bộ phận, SĐT và Nội dung.

## 4. Performance
- Toàn bộ Assets được tối ưu qua cơ chế Lazy Load và Error Boundary (Fallback images).