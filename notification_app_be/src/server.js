const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Backend Running Successfully",
  });
});

app.get("/notifications", async (req, res) => {
  try {

    const axios = require("axios");
    const https = require("https");

    const httpsAgent =
      new https.Agent({
        rejectUnauthorized: false,
      });

    const response =
      await axios.get(
        "https://4.224.186.213/evaluation-service/notifications",
        {
          httpsAgent,

          headers: {
            Authorization:
              `Bearer ${process.env.ACCESS_TOKEN}`,
          },
        }
      );

    let notifications =
  response.data.notifications;

const { type, page = 1, limit = 10 } =
  req.query;

// FILTERING

if (type) {
  notifications = notifications.filter(
    (notification) =>
      notification.Type.toLowerCase() ===
      type.toLowerCase()
  );
}

// PAGINATION

const startIndex =
  (page - 1) * limit;

const endIndex =
  startIndex + Number(limit);

const paginatedNotifications =
  notifications.slice(
    startIndex,
    endIndex
  );

res.json({
  success: true,

  total: notifications.length,

  page: Number(page),

  limit: Number(limit),

  data: paginatedNotifications,
});

  } catch (error) {

    console.log("FULL ERROR:");
    if (error.response) {
        console.log(error.response.data);
    } else {
        console.log(error.message);
    }

    res.status(500).json({
      success: false,
      message:
        "Failed to fetch notifications",
    });
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});