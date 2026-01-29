require("dotenv").config();

const required = [
  "JIRA_PAT",
  "JIRA_WORKER",
  "Q_USERNAME",
  "Q_PASSWORD"
];

required.forEach(k => {
  if (!process.env[k]) {
    console.error(`❌ ENV ${k} belum diset`);
    process.exit(1);
  }
});

module.exports = {
  TOKEN: process.env.JIRA_PAT,
  WORKER: process.env.JIRA_WORKER,
  WORKLOG_URL:
    "https://jira.bri.co.id/rest/tempo-timesheets/4/worklogs/",
  EXPORT_URL:
    "https://jira.bri.co.id/rest/tempo-timesheets/4/worklogs/export/filter",
  WORK_TYPE_ID: 7,
  Q_USERNAME: process.env.Q_USERNAME,
  Q_PASSWORD: process.env.Q_PASSWORD
};
