const express = require("express");
const router = express.Router();
const videoController = require("../controllers/videoController");

router.get("/home", videoController.getHomeVideo);

module.exports = router;