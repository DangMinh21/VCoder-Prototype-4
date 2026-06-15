# VCoder Prototype A1

Prototype này là bản demo cho **VCoder - AI-Ready Developer Platform**, tập trung vào Track A1: đánh giá cách người học viết prompt, lập kế hoạch, khoanh phạm vi, đặt ràng buộc, nêu tiêu chí chấp nhận và đối chiếu qua mini-viva.

Ứng dụng được xây dựng bằng Next.js và dùng dữ liệu demo có sẵn trong repo. Hiện tại prototype chỉ mở Track A1; các track A2-A5 được khóa để tập trung kiểm chứng luồng A1 trước.

## Yêu cầu

- Node.js 20+
- npm

## Cài đặt

```bash
npm install
```

## Chạy prototype

```bash
npm run dev
```

Sau khi server sẵn sàng, mở:

```text
http://localhost:3000
```

## Lệnh kiểm tra

```bash
npm test
npm run typecheck
npm run build
```

## Luồng demo chính

1. Mở trang landing và chọn Track A1.
2. Làm bài diagnostic với Prompt/Plan, Scope, Constraints, Acceptance Criteria, Context và Mini-viva.
3. Xem Judge trích xuất criteria/evidence từ bài làm.
4. Xem Profile với level A1, tiến độ L0-L4, criteria, evidence và quick wins.
5. Mở lesson L2-N1, L2-N2, capstone và gate L2.
6. Xem dashboard cohort và trang docs audit nếu cần kiểm tra nguồn nội dung.

## Ghi chú

- Dữ liệu tiến độ được lưu trong `localStorage`.
- Judge trong prototype là logic demo deterministic, không gọi LLM provider.
- Nội dung chi tiết của A1 nằm trong `src/content` và các tài liệu nguồn trong `docs`.
