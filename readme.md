# 🚀 Jira Tempo → Quadrang Automation

Automasi end-to-end untuk menghubungkan **Jira Tempo Timesheets** dengan **Quadrang Timesheet**.

Project ini dibuat untuk menghilangkan proses manual input timesheet dengan alur:
- Auto fill worklog di Jira Tempo
- Export timesheet Jira Tempo ke Excel
- Login ke Quadrang secara otomatis
- Create timesheet bulanan di Quadrang
- Import Excel ke Quadrang

---

## ✨ Features

- ✅ Auto fill Jira Tempo
- 📅 Skip weekend & hari libur nasional
- 📦 Export Jira Tempo ke Excel
- 🔐 Login Quadrang (session + CSRF)
- 🗂️ Create monthly timesheet Quadrang
- 📥 Import Excel ke Quadrang
- ⏰ Siap dijalankan manual atau via cron

---

## 🧠 Flow Automation

```text
Jira Tempo
   ↓
Auto Fill Worklog
   ↓
Export Excel
   ↓
Quadrang Login
   ↓
Create Timesheet
   ↓
Import Excel
