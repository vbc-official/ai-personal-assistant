#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
