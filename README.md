# AI Personal Assistant (`AI-19`)

> **Sắp xếp lịch và nhắc việc cá nhân.** — Dành cho **Cá nhân** | Phân nhóm: **Tiềm năng** | Danh mục: `Popular, Automation, Lifestyle`

Sắp xếp lịch và nhắc việc cá nhân.

---

## Khi nào sử dụng (When to Use)

- Người dùng cần **sắp xếp lịch trình ngày/tuần** và **nhắc việc cá nhân** khi có quá nhiều đầu việc chồng chéo.
- Cần **ưu tiên hóa công việc** theo mức độ khẩn cấp và quan trọng (**Ma trận Eisenhower**).
- Cần lập **lịch theo khối thời gian (Time-blocking)** phù hợp với nhịp năng lượng sinh học (giờ tập trung cao vs giờ xử lý việc nhẹ).
- Cần **xử lý xung đột lịch (Conflict Resolution)**, thêm khoảng đệm (buffer) giữa các cuộc hẹn hoặc thiết lập **thói quen & điểm kích hoạt nhắc việc (Habit/Reminder Triggers)**.
- Cần thực hiện **nghi thức tổng kết tuần (Weekly Review)** để dọn dẹp tồn đọng và lập kế hoạch tuần mới.

## Quy trình thực hiện (Workflow)

1. **Thu thập & Phân loại theo Ma trận Eisenhower**
2. **Kiểm tra xung đột & Thiết lập vùng đệm (Conflict & Buffer Planning)**
3. **Phân bổ Time-Blocking theo mức năng lượng (Energy Mapping)**
4. **Thiết kế Điểm kích hoạt nhắc việc & Thói quen (Habit & Reminder Triggers)**
5. **Nghi thức Tổng kết tuần (Weekly Review Ritual)**

## Tài liệu bên trong

- [skills/ai-personal-assistant/SKILL.md](./skills/ai-personal-assistant/SKILL.md) — Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-personal-assistant/references/templates.md](./skills/ai-personal-assistant/references/templates.md) — Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-personal-assistant.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-personal-assistant/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-personal-assistant\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-personal-assistant/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-personal-assistant/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** — Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).
