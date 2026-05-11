const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const requestLogger = require("./middleware/requestLogger");
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(requestLogger);
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Notification Backend Running Successfully",
  });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});