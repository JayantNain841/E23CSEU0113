const express = require("express");

const router = express.Router();

const fetchNotifications =
  require("../services/notificationService");

router.get("/", async (req, res) => {
  try {

    const notifications =
      await fetchNotifications();

    res.json({
      success: true,
      total: notifications.length,
      page: 1,
      limit: 10,
      data: notifications,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message:
        "Failed to fetch notifications",
    });
  }
});

module.exports = router;