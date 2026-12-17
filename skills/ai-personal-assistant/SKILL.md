---
name: ai-personal-assistant
description: >
  Sắp xếp lịch trình cá nhân, phân loại việc theo ma trận Eisenhower, phân bổ khung giờ theo mức năng lượng (time-blocking), dự phòng xung đột lịch và thiết lập nghi thức tổng kết tuần.
  Use when organizing personal schedules, prioritizing tasks with Eisenhower Matrix, planning time-blocks, resolving calendar conflicts, or building reminder and habit triggers.
metadata:
  code: AI-19
  title: "AI Personal Assistant"
  group: "Tiềm năng"
  priority: null
  target_users: "Cá nhân"
  score: 5
  menu_categories:
    - "Popular"
    - "Automation"
    - "Lifestyle"
  version: "1.0.0"
---

# AI Personal Assistant

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Kỹ năng trợ lý cá nhân giúp tối ưu thời gian, cân bằng năng lượng và biến danh sách việc rời rạc thành lịch trình thực tế có thể thực hiện bền vững.

## Khi nào kích hoạt (When to Use)

- Người dùng cần **sắp xếp lịch trình ngày/tuần** và **nhắc việc cá nhân** khi có quá nhiều đầu việc chồng chéo.
- Cần **ưu tiên hóa công việc** theo mức độ khẩn cấp và quan trọng (**Ma trận Eisenhower**).
- Cần lập **lịch theo khối thời gian (Time-blocking)** phù hợp với nhịp năng lượng sinh học (giờ tập trung cao vs giờ xử lý việc nhẹ).
- Cần **xử lý xung đột lịch (Conflict Resolution)**, thêm khoảng đệm (buffer) giữa các cuộc hẹn hoặc thiết lập **thói quen & điểm kích hoạt nhắc việc (Habit/Reminder Triggers)**.
- Cần thực hiện **nghi thức tổng kết tuần (Weekly Review)** để dọn dẹp tồn đọng và lập kế hoạch tuần mới.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

| Tham số đầu vào | Mô tả | Mặc định thông minh (Smart Default) |
| :--- | :--- | :--- |
| **Danh sách việc & lịch cố định** | Các đầu việc cần làm, hạn chót, cuộc họp/lịch hẹn không thể dời | Bắt buộc có ít nhất danh sách việc hoặc khung giờ rảnh |
| **Khung giờ làm việc & nghỉ ngơi** | Giờ bắt đầu, kết thúc ngày và giờ nghỉ trưa | 08:30-12:00, nghỉ 12:00-13:30, 13:30-17:30 (linh hoạt theo thông tin người dùng) |
| **Nhịp năng lượng (Energy Profile)** | Giờ tỉnh táo nhất cho việc sâu (Deep Work) | Sáng sớm (08:30-11:00) cho Deep Work; chiều cho họp & việc hành chính |
| **Khoảng đệm (Buffer)** | Thời gian nghỉ chuyển tiếp giữa các khối việc | Tối thiểu 10-15 phút giữa các cuộc họp/khối việc lớn |
| **Giới hạn tải trọng ngày** | Số giờ làm việc hiệu quả tối đa | Chỉ lấp tối đa 80% quỹ thời gian rảnh; 20% còn lại để dự phòng phát sinh |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Thu thập & Phân loại theo Ma trận Eisenhower**
   - Chia toàn bộ đầu việc thành 4 nhóm rõ ràng:
     - **Q1 (Khẩn cấp & Quan trọng)**: Làm ngay hôm nay (hạn chót gần, tác động lớn).
     - **Q2 (Quan trọng, Không khẩn cấp)**: Lên lịch khối thời gian cố định để bảo vệ (Deep Work, sức khỏe, học tập, chiến lược).
     - **Q3 (Khẩn cấp, Không quan trọng)**: Gộp lô xử lý nhanh cuối ngày hoặc ủy quyền nếu có thể.
     - **Q4 (Không khẩn cấp, Không quan trọng)**: Loại bỏ hoặc hoãn vô thời hạn để giải phóng tâm trí.

2. **Kiểm tra xung đột & Thiết lập vùng đệm (Conflict & Buffer Planning)**
   - Khóa cứng các lịch cố định (cuộc họp, lịch hẹn) trước, sau đó kiểm tra trùng giờ và thời gian di chuyển.
   - Cảnh báo ngay nếu tổng thời lượng việc vượt quá 80% quỹ thời gian rảnh; đề xuất rõ việc nào nên dời sang ngày khác.

3. **Phân bổ Time-Blocking theo mức năng lượng (Energy Mapping)**
   - Ghép việc **Năng lượng cao (Deep Work)** vào khung giờ tỉnh táo nhất (khối 60-90 phút, tắt thông báo).
   - Gom các việc vụn (trả lời email, gọi điện, thủ tục hành chính) vào một **khối xử lý theo lô (Batching Block)** 30-45 phút để tránh phân mảnh chú ý.

4. **Thiết kế Điểm kích hoạt nhắc việc & Thói quen (Habit & Reminder Triggers)**
   - Gắn mỗi việc dễ quên với công thức neo hành vi: `Khi [ngữ cảnh/thói quen sẵn có] -> Tôi sẽ [hành động nhỏ] -> Nhắc lúc [giờ cụ thể]`.

5. **Nghi thức Tổng kết tuần (Weekly Review Ritual)**
   - Tạo danh sách kiểm tra 15 phút cuối tuần: Đóng việc đã xong -> Dọn hộp thư/ghi chú -> Chuyển việc dời sang tuần sau -> Chọn tối đa 3 mục tiêu trọng tâm (Top 3 MITs) cho tuần mới.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

1. **Bảng phân loại Eisenhower**: Bốn nhóm Q1-Q4 kèm lý do sắp xếp ngắn gọn.
2. **Lịch trình Time-Blocking chi tiết**: Bảng `Khung giờ | Hoạt động | Loại năng lượng | Ghi chú / Buffer`.
3. **Cảnh báo xung đột & Phương án điều chỉnh**: Nêu rõ việc nào cần cắt/dời nếu lịch quá tải.
4. **Hệ thống nhắc việc & Thói quen**: Danh sách trigger cụ thể để cài vào lịch/điện thoại.
5. **Checklist Tổng kết tuần (Weekly Review)**: Bộ câu hỏi/bước rà soát nhanh cuối tuần.

### Quy tắc xử lý khi lịch quá tải (Overload Protocol)
- Khi tổng thời gian việc Q1 + Q2 vượt quá quỹ giờ thực tế trong ngày:
  1. Giữ nguyên tối đa **3 việc trọng tâm (MITs)** không thể dời.
  2. Chuyển toàn bộ việc Q3 sang khối xử lý lô 30 phút cuối ngày hoặc đề xuất ủy quyền.
  3. Đề xuất cụ thể việc nào cần **dời sang ngày mai** hoặc **chia nhỏ thành bước 30 phút** để vẫn khởi động được tiến độ.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Đối chiếu kế hoạch với [references/templates.md](./references/templates.md) trước khi gửi người dùng:

- [ ] **Không nhồi nhét 100% thời gian**: Luôn có khoảng đệm (buffer) nghỉ ngơi và xử lý việc đột xuất.
- [ ] **Khớp mức năng lượng**: Việc đòi hỏi tư duy sâu không bị đẩy vào cuối ngày mệt mỏi (trừ khi người dùng là cú đêm và đã nêu rõ).
- [ ] **Có ưu tiên rõ ràng**: Tối đa 1-3 việc trọng tâm (MITs - Most Important Tasks) mỗi ngày.
- [ ] **Xử lý minh bạch các việc quá tải**: Nêu rõ việc nào cần hoãn/ủy quyền thay vì cố nhét vào lịch.
- [ ] **Trigger nhắc việc hành động được**: Có mốc thời gian hoặc ngữ cảnh kích hoạt cụ thể, dễ cài đặt.
- [ ] **Tính thực tế cao**: Thời lượng ước tính cho từng khối việc hợp lý, tính cả thời gian chuyển tiếp giữa các việc.
- [ ] **Cân bằng bền vững**: Không cắt bỏ hoàn toàn giờ ăn trưa, nghỉ ngơi hoặc thời gian phục hồi cá nhân.

### Lỗi thường gặp cần tránh (Anti-Patterns)
- **Lịch "hoàn hảo trên giấy"**: Xếp các việc sát nhau không có 1 phút trống, chỉ cần trễ một cuộc họp là sụp đổ cả ngày.
- **Đánh giá thấp thời gian thực tế**: Ước lượng 30 phút cho việc thực tế cần 90 phút; luôn áp dụng hệ số an toàn khi chưa chắc chắn.
- **Bỏ qua việc Q2**: Dồn 100% thời gian dập lửa (Q1) và trả lời tin nhắn (Q3), khiến mục tiêu dài hạn không bao giờ nhúc nhích.
- **Đặt quá nhiều MITs**: Liệt kê 8-10 việc "quan trọng nhất" trong ngày làm mất tác dụng ưu tiên.
- **Nhắc việc không có ngữ cảnh**: Chỉ ghi "Đọc sách" lúc 20:00 mà không gắn với thói quen neo cụ thể.

### Gợi ý điều chỉnh theo đối tượng
- **Người làm sáng tạo / lập trình**: Ưu tiên khối Deep Work 90 phút liên tục vào buổi sáng, dời toàn bộ họp ngắn sang đầu giờ chiều.
- **Người làm quản lý / vận hành nhiều họp**: Gom các cuộc họp 1-1 vào cùng 1 buổi, giữ ít nhất 2 khối 60 phút không họp để xử lý công việc chiến lược.
