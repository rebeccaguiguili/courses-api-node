const express = require("express");

const routes = require("./routes");
const logger = require("./middlewares/logger.middleware");
const timer = require("./middlewares/timer.middleware");

const app = express();

app.use(express.json());
app.use(timer);
app.use(logger);

app.use("/api/v1", routes);

module.exports = app;