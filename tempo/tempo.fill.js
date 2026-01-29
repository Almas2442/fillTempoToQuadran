const axios = require("axios");
const dayjs = require("dayjs");
const { isWeekend, isHoliday } = require("../config/calendar");
const { WORKLOG_URL, WORKER, WORK_TYPE_ID } = require("../config/env");
const DAILY_LOGS = require("../daily.config");
const { delay } = require("../utils");

exports.fillTempo = async (from, to, headers) => {
  let date = dayjs(from);
  const end = dayjs(to);

  while (date.diff(end, "day") <= 0) {
    if (isWeekend(date) || isHoliday(date)) {
      date = date.add(1, "day");
      continue;
    }

    if (isHoliday(date)) {
      console.log(`🎌 ${date.format("YYYY-MM-DD")} libur nasional`);
      date = date.add(1, "day");
      continue;
    }

    console.log(`📅 ${date.format("YYYY-MM-DD")}`);

    for (const log of DAILY_LOGS) {
      await axios.post(
        WORKLOG_URL,
        {
          started: date.format(`YYYY-MM-DDT${log.start}:00.000`),
          timeSpentSeconds: log.seconds,
          originTaskId: log.taskId,
          worker: WORKER,
          comment: log.comment,
          attributes: {
            _WorkType_: {
              workAttributeId: WORK_TYPE_ID,
              value: log.workType
            }
          }
        },
        { headers }
      );

      console.log(`  ✅ ${log.start} ${log.workType}`);
      await delay(500);
    }

    date = date.add(1, "day");
  }
};
