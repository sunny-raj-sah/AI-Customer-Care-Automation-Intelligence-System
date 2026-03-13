const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const messageRoutes = require("./routes/messageRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const trendRoutes = require("./routes/trendRoutes");
const insightRoutes = require("./routes/insightRoutes");


const app = express();

app.use(cors());
app.use(express.json());
connectDB();

app.get("/", (req, res) => {
  res.send("Beastlife AI Customer Support System Running");
});
app.use("/api", messageRoutes);
app.use("/api", analyticsRoutes);
app.use("/api", trendRoutes);
app.use("/api", insightRoutes);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});