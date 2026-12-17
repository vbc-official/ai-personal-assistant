import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-personal-assistant",
  "title": "AI Personal Assistant - Organize personal schedules and task reminders | Sắp xếp lịch và nhắc việc cá nhân",
  "description": "Organize personal schedules and task reminders. Sắp xếp lịch và nhắc việc cá nhân. Target: Individuals / Cá nhân.",
  "prompts": [
    "Người dùng cần sắp xếp lịch trình ngày/tuần và nhắc việc cá nhân khi có quá nhiều đầu việc chồng chéo",
    "Cần ưu tiên hóa công việc theo mức độ khẩn cấp và quan trọng (Ma trận Eisenhower)",
    "Cần lập lịch theo khối thời gian (Time-blocking) phù hợp với nhịp năng lượng sinh học (giờ tập trung cao vs giờ xử lý việc nhẹ)"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

export function formatPromptChecklist(): string {
  return SKILL_SPEC.prompts.map((p, i) => `${i + 1}. [ ] ${p}`).join("\n");
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
