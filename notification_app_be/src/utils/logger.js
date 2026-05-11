const Log = require("../../../logging_middleware/src/index");
const TOKEN = process.env.ACCESS_TOKEN;
async function backendLogger(level, pkg, message) {
  await Log("backend", level, pkg, message, TOKEN);
}
module.exports = backendLogger;