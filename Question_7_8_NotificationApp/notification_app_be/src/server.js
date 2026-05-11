const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

const BASE_URL =
  "http://20.244.56.144/evaluation-service";

const TOKEN =
  process.env.ACCESS_TOKEN;

// ============================================
// HOME ROUTE
// ============================================

app.get("/", (req, res) => {

  res.json({
    success: true,
    message:
      "Notification Backend Running Successfully",
  });
});

// ============================================
// FETCH ALL NOTIFICATIONS
// ============================================

app.get("/notifications", async (req, res) => {

  try {

    console.log(
      "Notifications API called"
    );

    const page =
      parseInt(req.query.page) || 1;

    const limit =
      parseInt(req.query.limit) || 10;

    const type =
      req.query.type || "";

    let notifications = [];

    // ============================================
    // TRY FETCHING FROM EXTERNAL API
    // ============================================

    try {

      const response =
        await axios.get(
          `${BASE_URL}/notifications`,
          {
            headers: {
              Authorization:
                `Bearer ${TOKEN}`,
            },

            timeout: 5000,
          }
        );

      notifications =
        response.data;

      console.log(
        "Fetched from external API"
      );

    } catch (apiError) {

      console.log(
        "External API failed. Using fallback data."
      );

      // ============================================
      // FALLBACK MOCK DATA
      // ============================================

      notifications = [
        {
          ID: "1",
          Type: "Placement",
          Message:
            "Microsoft hiring drive",
          Timestamp:
            new Date(),
        },

        {
          ID: "2",
          Type: "Result",
          Message:
            "Mid semester results declared",
          Timestamp:
            new Date(),
        },

        {
          ID: "3",
          Type: "Event",
          Message:
            "Hackathon registration open",
          Timestamp:
            new Date(),
        },

        {
          ID: "4",
          Type: "Placement",
          Message:
            "Amazon internship opportunity",
          Timestamp:
            new Date(),
        },

        {
          ID: "5",
          Type: "Event",
          Message:
            "Tech Fest 2026",
          Timestamp:
            new Date(),
        },

        {
          ID: "6",
          Type: "Result",
          Message:
            "Project review completed",
          Timestamp:
            new Date(),
        },

        {
          ID: "7",
          Type: "Placement",
          Message:
            "Google Summer Internship",
          Timestamp:
            new Date(),
        },

        {
          ID: "8",
          Type: "Event",
          Message:
            "Coding Contest tomorrow",
          Timestamp:
            new Date(),
        },

        {
          ID: "9",
          Type: "Result",
          Message:
            "Internal marks uploaded",
          Timestamp:
            new Date(),
        },

        {
          ID: "10",
          Type: "Placement",
          Message:
            "Infosys recruitment drive",
          Timestamp:
            new Date(),
        },

        {
          ID: "11",
          Type: "Event",
          Message:
            "AI Workshop",
          Timestamp:
            new Date(),
        },

        {
          ID: "12",
          Type: "Placement",
          Message:
            "TCS Ninja Hiring",
          Timestamp:
            new Date(),
        },
      ];
    }

    // ============================================
    // FILTERING
    // ============================================

    if (type) {

      notifications =
        notifications.filter(
          (item) =>
            item.Type === type
        );
    }

    // ============================================
    // PAGINATION
    // ============================================

    const start =
      (page - 1) * limit;

    const end =
      start + limit;

    const paginated =
      notifications.slice(
        start,
        end
      );

    res.json({
      success: true,
      total:
        notifications.length,
      page,
      limit,
      data: paginated,
    });

  } catch (error) {

    console.log(
      "BACKEND ERROR:"
    );

    console.log(
      error.message
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to fetch notifications",
      error:
        error.message,
    });
  }
});

// ============================================
// PRIORITY NOTIFICATIONS
// ============================================

app.get(
  "/notifications/priority",
  async (req, res) => {

    try {

      let notifications = [];

      try {

        const response =
          await axios.get(
            `${BASE_URL}/notifications`,
            {
              headers: {
                Authorization:
                  `Bearer ${TOKEN}`,
              },

              timeout: 5000,
            }
          );

        notifications =
          response.data;

      } catch (apiError) {

        console.log(
          "Priority API fallback data used."
        );

        notifications = [
          {
            ID: "1",
            Type: "Placement",
            Message:
              "Microsoft hiring drive",
            Timestamp:
              new Date(),
          },

          {
            ID: "2",
            Type: "Result",
            Message:
              "Results announced",
            Timestamp:
              new Date(),
          },

          {
            ID: "3",
            Type: "Event",
            Message:
              "Hackathon event",
            Timestamp:
              new Date(),
          },

          {
            ID: "4",
            Type: "Placement",
            Message:
              "Google hiring drive",
            Timestamp:
              new Date(),
          },
        ];
      }

      // ============================================
      // PRIORITY SORTING
      // ============================================

      const priorityMap = {
        Placement: 3,
        Result: 2,
        Event: 1,
      };

      notifications.sort(
        (a, b) =>
          priorityMap[b.Type] -
          priorityMap[a.Type]
      );

      const topNotifications =
        notifications.slice(
          0,
          10
        );

      res.json({
        success: true,
        count:
          topNotifications.length,
        data:
          topNotifications,
      });

    } catch (error) {

      console.log(
        "PRIORITY ERROR:"
      );

      console.log(
        error.message
      );

      res.status(500).json({
        success: false,
        message:
          "Failed to fetch priority notifications",
        error:
          error.message,
      });
    }
  }
);

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );
});