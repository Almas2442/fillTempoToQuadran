// config/calendar.js
const axios = require("axios");
const localHolidays = require("../holidays-id.json");

let HOLIDAYS = [];

async function initHolidays(year) {
  try {
    const res = await axios.get(
      `https://api-harilibur.vercel.app/api?year=${year}`
    );

    HOLIDAYS = Array.from(new Set([
      ...res.data
        .filter(h => h.is_national_holiday)
        .map(h => h.holiday_date),
      ...localHolidays
    ]));
  } catch {
    HOLIDAYS = [...localHolidays];
  }
}

function isHoliday(date) {
    console.log(HOLIDAYS, "log libur");
    
  return HOLIDAYS.includes(date.format("YYYY-MM-DD"));
}

function isWeekend(date) {
  return date.day() === 0 || date.day() === 6;
}

module.exports = {
  initHolidays,
  isHoliday,
  isWeekend
};
