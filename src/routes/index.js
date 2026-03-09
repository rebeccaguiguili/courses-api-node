const express = require("express");
const router = express.Router();

const coursesRoutes = require("./courses.routes");
const { authMock } = require("../middlewares/auth.middleware");

router.get("/health", (req, res) => {
  res.json({
    status: "OK",
    requestTime: req.requestTime
  });
});

router.get("/me", authMock, (req, res) => {
  res.json(req.user);
});

router.use("/courses", coursesRoutes);

module.exports = router;