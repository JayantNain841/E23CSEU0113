const axios = require("axios");

const https = require("https");

const BASE_URL =
  "https://4.224.186.213/evaluation-service";

const httpsAgent = new https.Agent({
  rejectUnauthorized: false,
});

async function fetchNotifications() {

  const response = await axios.get(
    `${BASE_URL}/notifications`,
    {
      httpsAgent,

      headers: {
        Authorization:
          `Bearer ${process.env.ACCESS_TOKEN}`,
      },
    }
  );

  return response.data.notifications;
}

module.exports = fetchNotifications;