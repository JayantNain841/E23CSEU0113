const backendLogger = require("../utils/logger");
async function requestLogger(req, res, next) {
  await backendLogger(
    "info",
    "middleware",
    `${req.method} ${req.url} called`
  );
  next();
}
module.exports = requestLogger;