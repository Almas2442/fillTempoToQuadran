const { TOKEN } = require("./config/env");
const dayjs = require("dayjs");

const { fillTempo } = require("./tempo/tempo.fill");
const { exportTempo } = require("./tempo/tempo.export");
const { fillHeaders, exportHeaders } = require("./config/headers");

const { initHolidays } = require("./config/calendar");

const { login } = require("./quadrang/quadrang.client");
const { fetchTimesheetId } = require("./quadrang/quadrang.fetchId");
// const { createTimesheet, fetchTimesheetId } = require("./quadrang/quadrang.timesheet");
const { createMonthlyTimesheet } = require("./quadrang/quadrang.month");
const { importTimesheet } = require("./quadrang/quadrang.import");

const fillH = fillHeaders(TOKEN);
const exportH = exportHeaders(TOKEN);

(async () => {
  const FROM = "2026-02-01";
  const TO   = "2026-02-02";

  const month = dayjs(FROM).month() + 1;
  const year  = dayjs(FROM).year();

  console.log("🚀 START AUTOMATION");

  await initHolidays(dayjs(FROM).year());
  await fillTempo(FROM, TO, fillH);
  // await exportTempo(FROM, TO, exportH);
  const excelPath = await exportTempo(FROM, TO, exportH);

  await login();
  createMonthlyTimesheet({
        userId: "",
        month,
        year
    });
  const timesheetId = await fetchTimesheetId(month, year);
    console.log("🆔 Timesheet ID:", timesheetId);
  await importTimesheet(timesheetId, excelPath);

  console.log("🎉 SEMUA SELESAI");
})();
