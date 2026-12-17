# AI Personal Assistant

> **EN:** Organize personal schedules and task reminders | **VI:** Sắp xếp lịch và nhắc việc cá nhân
> **Target Users / Đối tượng:** Individuals / Cá nhân | **Group:** Tiềm năng | **Categories:** `Popular, Automation, Lifestyle`

Organize personal schedules and task reminders. Sắp xếp lịch và nhắc việc cá nhân.

---

## When to Use / Khi nào sử dụng

- Người dùng cần **sắp xếp lịch trình ngày/tuần** và **nhắc việc cá nhân** khi có quá nhiều đầu việc chồng chéo.
- Cần **ưu tiên hóa công việc** theo mức độ khẩn cấp và quan trọng (**Ma trận Eisenhower**).
- Cần lập **lịch theo khối thời gian (Time-blocking)** phù hợp với nhịp năng lượng sinh học (giờ tập trung cao vs giờ xử lý việc nhẹ).
- Cần **xử lý xung đột lịch (Conflict Resolution)**, thêm khoảng đệm (buffer) giữa các cuộc hẹn hoặc thiết lập **thói quen & điểm kích hoạt nhắc việc (Habit/Reminder Triggers)**.
- Cần thực hiện **nghi thức tổng kết tuần (Weekly Review)** để dọn dẹp tồn đọng và lập kế hoạch tuần mới.

## Workflow / Quy trình thực hiện

1. **Thu thập & Phân loại theo Ma trận Eisenhower**
2. **Kiểm tra xung đột & Thiết lập vùng đệm (Conflict & Buffer Planning)**
3. **Phân bổ Time-Blocking theo mức năng lượng (Energy Mapping)**
4. **Thiết kế Điểm kích hoạt nhắc việc & Thói quen (Habit & Reminder Triggers)**
5. **Nghi thức Tổng kết tuần (Weekly Review Ritual)**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-personal-assistant/SKILL.md](./skills/ai-personal-assistant/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-personal-assistant/references/templates.md](./skills/ai-personal-assistant/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-personal-assistant.git
```

### Antigravity (Plugin)
Copy `ai-personal-assistant/` into your plugins directory / Chép thư mục `ai-personal-assistant/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-personal-assistant\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-personal-assistant/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-personal-assistant/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-personal-assistant/SKILL.md` and bilingual templates in `skills/ai-personal-assistant/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Người dùng cần sắp xếp lịch trình ngày/tuần và nhắc việc cá nhân khi có quá nhiều đầu việc chồng chéo"*
- *"Cần ưu tiên hóa công việc theo mức độ khẩn cấp và quan trọng (Ma trận Eisenhower)"*
- *"Cần lập lịch theo khối thời gian (Time-blocking) phù hợp với nhịp năng lượng sinh học (giờ tập trung cao vs giờ xử lý việc nhẹ)"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
