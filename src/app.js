const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const authRoutes = require("./routes/authRoutes");
const conversationRoutes = require("./routes/conversationRoutes");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const rateLimiter = require("./middleware/rateLimiter");
const { swaggerUi, swaggerSpec } = require("./config/swagger");

const app = express();

app.use(helmet());
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://smartdesk-ai-ten.vercel.app',
    'https://smartdesk-fkakwx40n-divya-raj-singhs-projects.vercel.app'
  ],
  credentials: true
}));
app.use(morgan("combined"));
app.use(express.json({ limit: "1mb" }));
app.use(rateLimiter);

app.get("/", (req, res) => {
  res.status(200).json({
    service: "SmartDesk AI API",
    status: "running",
  });
});

app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/auth", authRoutes);
app.use("/api/conversations", conversationRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;