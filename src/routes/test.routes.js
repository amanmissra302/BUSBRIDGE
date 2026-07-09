const express = require("express");
const { setRedis, getRedis, deleteRedis } = require("../controllers/test.controller");

const router = express.Router();

router.get("/set", setRedis);
router.get("/get", getRedis);
router.get("/delete", deleteRedis);

module.exports = router;