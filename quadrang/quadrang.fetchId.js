const { client } = require("./quadrang.client");

async function fetchTimesheetId(month, year) {
  const res = await client.get(
    `https://quadrang.steradian.co.id/attendance/timesheet-view/?month=${month}&year=${year}`
  );

  if (res.status !== 200) {
    throw new Error("Gagal membuka halaman timesheet view");
  }

  // Cari link /attendance/task/{id}
  const match = res.data.match(/\/attendance\/task\/(\d+)/);

  if (!match) {
    throw new Error("Timesheet ID tidak ditemukan di halaman");
  }

  const timesheetId = match[1];
  console.log("✅ Timesheet ID ditemukan:", timesheetId);

  return timesheetId;
}

module.exports = { fetchTimesheetId };
