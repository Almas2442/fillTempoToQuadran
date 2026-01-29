const dayjs = require("dayjs");
const { login } = require("./quadrang.client");
const { createMonthlyTimesheet } = require("./quadrang.month");
const { fetchTimesheetId } = require("./quadrang.fetchId");

(async () => {
    const FROM = "2026-02-01";
    const month = dayjs(FROM).month() + 1;
    const year = dayjs(FROM).year();

    await login();
    await createMonthlyTimesheet({
        userId: "",
        month,
        year
    });

    const timesheetId = await fetchTimesheetId(month, year);
    console.log("🆔 Timesheet ID:", timesheetId);
})();
