const express = require("express");

const authMiddleware = require("../middlewares/auth.middleware");
const adminMiddleware = require("../middlewares/admin.middleware");
const scheduleController = require("../controllers/schedule.controller");

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  scheduleController.addSchedule
);

router.get(
  "/",
  scheduleController.getAllSchedules
);



module.exports = router;