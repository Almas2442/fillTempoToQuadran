exports.fillHeaders = token => ({
  Authorization: `Bearer ${token}`,
  "Content-Type": "application/json",
  Accept: "application/json",
  "X-Atlassian-Token": "no-check"
});

exports.exportHeaders = token => ({
  Authorization: `Bearer ${token}`,
  Accept: "application/vnd.ms-excel",
  "X-Atlassian-Token": "no-check"
});
