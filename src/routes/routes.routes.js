const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const adminMiddleware = require("../middlewares/admin.middleware");
const routeController = require("../controllers/route.controller");

const router = express.Router();

router.post(
    "/",
    authMiddleware,
    adminMiddleware,
    routeController.addRoute
);

router.get("/", routeController.getAllRoute);

router.get("/:id", routeController.getRouteById);

module.exports = router;