const express = require("express");
const router = express.Router();
const carouselController = require("../controllers/carouselController");

// Public route to get carousel images
router.get("/", carouselController.getCarouselImages);

module.exports = router;