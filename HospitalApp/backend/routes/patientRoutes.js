const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

console.log("✅ PATIENT ROUTES LOADED"); // ADD THIS LINE

router.get("/:patientId/appointments", authController.getPatientAppointments);
router.post("/", authController.bookAppointment);

module.exports = router;