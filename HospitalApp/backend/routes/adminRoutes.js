const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");

console.log("✅ ADMIN ROUTES LOADED");

// Test route
router.get("/test", (req, res) => {
  res.json({ message: "Admin routes working!" });
});

// Doctor management routes
router.post("/doctors", adminController.addDoctor);
router.get("/doctors", adminController.getDoctors);
router.put("/doctors/:id", adminController.updateDoctor);
router.delete("/doctors/:id", adminController.deleteDoctor);

// Patient management routes
router.get("/patients", adminController.getPatients);

// Appointment management routes
router.get("/appointments", adminController.getAllAppointments);

module.exports = router;