const axios = require("axios");
const { wrapper } = require("axios-cookiejar-support");
const tough = require("tough-cookie");
const qs = require("qs");
const cheerio = require("cheerio"); // ⬅️ BARU
const { Q_USERNAME, Q_PASSWORD } = require("../config/env");

const jar = new tough.CookieJar();

const client = wrapper(
  axios.create({
    jar,
    withCredentials: true,
    validateStatus: () => true
  })
);

async function login() {
  // 1️⃣ GET login page
  const res = await client.get(
    "https://quadrang.steradian.co.id/login/"
  );

  // 2️⃣ PARSE CSRF DARI HTML
  const $ = cheerio.load(res.data);
  const csrf = $('input[name="csrfmiddlewaretoken"]').val();

  if (!csrf) {
    throw new Error("CSRF token tidak ditemukan di HTML");
  }

  // 3️⃣ POST login
  const loginRes = await client.post(
    "https://quadrang.steradian.co.id/login/",
    qs.stringify({
      username: Q_USERNAME,
      password: Q_PASSWORD,
      csrfmiddlewaretoken: csrf
    }),
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Referer: "https://quadrang.steradian.co.id/accounts/login/"
      }
    }
  );

  if (![200, 302].includes(loginRes.status)) {
    throw new Error("Login gagal");
  }

  console.log("✅ Login Quadrang berhasil");
}

function getCSRF() {
  return jar
    .getCookiesSync("https://quadrang.steradian.co.id")
    .find(c => c.key === "csrftoken")?.value;
}

module.exports = { client, login, getCSRF };

