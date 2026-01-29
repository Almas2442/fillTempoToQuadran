const fs = require("fs");
const FormData = require("form-data");
const { client, getCSRF } = require("./quadrang.client");

async function importTimesheet(timesheetId, filePath) {
//   const client = getClient();
  const csrf = getCSRF();

  if (!csrf) throw new Error("CSRF hilang");
  if (!fs.existsSync(filePath)) {
    throw new Error("File Excel tidak ditemukan");
  }

  const form = new FormData();

  // 🔥 WAJIB SAMA PERSIS DENGAN BROWSER
  form.append("csrfmiddlewaretoken", csrf);
  form.append("excel_file", fs.createReadStream(filePath));

  const res = await client.post(
    `https://quadrang.steradian.co.id/attendance/import-timesheet/${timesheetId}`,
    form,
    {
      headers: {
        ...form.getHeaders(), // 🔥 JANGAN SET CONTENT-TYPE MANUAL
        Origin: "https://quadrang.steradian.co.id",
        Referer: `https://quadrang.steradian.co.id/attendance/task/${timesheetId}`
      },
      maxRedirects: 0,
      validateStatus: s => s < 500
    }
  );

  console.log(`📥 Import Excel selesai (status ${res.status})`);
}

module.exports = { importTimesheet };
