const qs = require("qs");
const { client, getCSRF } = require("./quadrang.client");

async function createMonthlyTimesheet({ userId, month, year }) {
  const csrf = getCSRF();
  if (!csrf) throw new Error("CSRF hilang");

  const res = await client.post(
    "https://quadrang.steradian.co.id/attendance/timesheet-create",
    qs.stringify({
      id_user: "",
      month,
      year
    }),
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "X-CSRFToken": csrf,
        Origin: "https://quadrang.steradian.co.id",
        Referer:
          "https://quadrang.steradian.co.id/attendance/timesheet-view/"
      }
    }
  );

  if (![200, 201, 302].includes(res.status)) {
    throw new Error(`Gagal create timesheet bulanan (${res.status})`);
  }

  console.log(`📅 Timesheet ${month}/${year} berhasil dibuat`);
}

module.exports = { createMonthlyTimesheet };
