const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const createError = require("http-errors");

const referenceRoutes = require("./routes/reference.routes");
const projectRoutes = require("./routes/project.routes");
const serviceRoutes = require("./routes/service.routes");
const userRoutes = require("./routes/user.routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

// Root health check
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Portfolio API running" });
});

// Mount resource routers
app.use("/api/references", referenceRoutes);
app.use("/api/contacts", referenceRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/users", userRoutes);

// 404 Not Found
app.use((req, res, next) => {
  next(createError(404, "Endpoint not found"));
});

// Global error handler (last)
app.use(errorHandler);

module.exports = app;
