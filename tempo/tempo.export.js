// tempo/tempo.export.js
const axios = require("axios");
const fs = require("fs");
const path = require("path");
const { WORKER, TOKEN } = require("../config/env");

const OUTPUT_DIR = path.resolve(__dirname, "../output");

const BASE = "https://jira.bri.co.id/rest/tempo-timesheets/4/worklogs";

const EXPORT_HEADERS = {
  Authorization: `Bearer ${TOKEN}`,
  Accept: "application/json",
  "X-Atlassian-Token": "no-check"
};

// =======================
// 1️⃣ CREATE FILTER
// =======================
async function createFilter(from, to) {
  const payload = {
    from,
    to,
    taskId: [],
    locationIds: [],
    projectKey: [],
    accountId: [],
    roleId: [],
    categoryTypeId: [],
    filterId: [],
    projectId: [],
    includeSubtasks: false,
    teamId: [],
    customerId: [],
    categoryId: [],
    epicKey: [],
    taskKey: [],
    worker: [WORKER]
  };

  const res = await axios.post(
    `${BASE}/export/filter`,
    payload,
    { headers: EXPORT_HEADERS }
  );

  console.log("🧾 Filter response:", res.data);

  const filterKey = res.data?.filterKey;

  if (!filterKey || typeof filterKey !== "string") {
    throw new Error("❌ Filter Key tidak valid");
  }

  return filterKey;
}

// =======================
// 2️⃣ DOWNLOAD EXCEL
// =======================
async function downloadExcel(filterKey, from) {
  if (typeof filterKey !== "string") {
    throw new Error("filterKey harus string");
  }

  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const filePath = path.join(
    OUTPUT_DIR,
    `tempo-${from.slice(0, 7)}.xls`
  );

  const url =
    `https://jira.bri.co.id/rest/tempo-timesheets/4/worklogs/export/${filterKey}` +
    `?format=excel`;

  console.log("⬇️ Download Excel:", url);

  const res = await axios.get(url, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "X-Atlassian-Token": "no-check",
      Accept:
        "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
    },
    responseType: "arraybuffer",
    maxRedirects: 5
  });

  fs.writeFileSync(filePath, res.data);

  console.log("✅ Excel tersimpan:", filePath);
  return filePath;
}

// =======================
// 🚀 MAIN EXPORT FUNCTION
// =======================
async function exportTempo(from, to) {
  console.log("📤 Membuat filter Tempo...");
  const filterId = await createFilter(from, to);

  console.log("📥 Download Excel...");
  const filePath = await downloadExcel(filterId, from, to);

  console.log("📦 Export BERHASIL:", filePath);
  return filePath;
}

module.exports = { exportTempo };
