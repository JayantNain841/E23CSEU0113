const axios = require("axios");
const https = require("https");
const BASE_URL = "https://4.224.186.213/evaluation-service";
const httpsAgent = new https.Agent({
  rejectUnauthorized: false,
});
async function Log(stack, level, pkg, message, token) {
  try {
    const response = await axios.post(
      `${BASE_URL}/logs`,
      {
        stack: stack,
        level: level,
        package: pkg,
        message: message,
      },
      {
        httpsAgent,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Logging failed");
    if (error.response) {
      console.error(error.response.data);
    } else {
      console.error(error.message);
    }
  }
}
module.exports = Log;