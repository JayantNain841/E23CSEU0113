const Log = require("../../../logging_middleware/src/index");
async function backendLogger(level, pkg, message) {
  const TOKEN = process.env.ACCESS_TOKEN;
  await Log(
    "backend",
    level,
    pkg,
    message,
    TOKEN
  );
}
module.exports = backendLogger;