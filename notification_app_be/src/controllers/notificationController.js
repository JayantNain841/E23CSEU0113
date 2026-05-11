const fetchNotifications = require("../services/notificationService");
const backendLogger = require("../utils/logger");
function getPriorityScore(type) {
  switch (type) {
    case "Placement":
      return 3;

    case "Result":
      return 2;

    case "Event":
      return 1;

    default:
      return 0;
  }
}

async function getNotifications(req, res) {
  try {
    await backendLogger(
      "info",
      "controller",
      "Fetching notifications"
    );

    let notifications = await fetchNotifications();

    // FILTERING

    const { type, page = 1, limit = 10 } = req.query;

    if (type) {
      notifications = notifications.filter(
        (notification) =>
          notification.Type.toLowerCase() ===
          type.toLowerCase()
      );
    }

    // PAGINATION

    const startIndex = (page - 1) * limit;

    const endIndex = startIndex + Number(limit);

    const paginatedNotifications =
      notifications.slice(startIndex, endIndex);

    res.status(200).json({
      success: true,
      total: notifications.length,
      page: Number(page),
      limit: Number(limit),
      data: paginatedNotifications,
    });
  } catch (error) {
    await backendLogger(
      "error",
      "controller",
      error.message
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch notifications",
    });
  }
}

async function getPriorityNotifications(req, res) {
  try {
    await backendLogger(
      "info",
      "controller",
      "Fetching priority notifications"
    );

    let notifications = await fetchNotifications();

    notifications.sort((a, b) => {
      const priorityDifference =
        getPriorityScore(b.Type) -
        getPriorityScore(a.Type);

      if (priorityDifference !== 0) {
        return priorityDifference;
      }

      return (
        new Date(b.Timestamp) -
        new Date(a.Timestamp)
      );
    });

    const topNotifications =
      notifications.slice(0, 10);

    res.status(200).json({
      success: true,
      count: topNotifications.length,
      data: topNotifications,
    });
  } catch (error) {
    await backendLogger(
      "error",
      "controller",
      error.message
    );
    res.status(500).json({
      success: false,
      message:
        "Failed to fetch priority notifications",
    });
  }
}
module.exports = {
  getNotifications,
  getPriorityNotifications,
};