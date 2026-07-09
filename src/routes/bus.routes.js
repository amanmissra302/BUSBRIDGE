const express = require("express");

const authMiddleware = require("../middlewares/auth.middleware");
const adminMiddleware = require("../middlewares/admin.middleware");
const busController = require("../controllers/bus.controller");

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  busController.addBus
);

router.get("/", busController.getAllBus);

router.get("/:id", busController.getBusById);

module.exports = router;