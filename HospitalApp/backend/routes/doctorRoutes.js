// const express = require("express");
// const router = express.Router();
// const adminController = require("../controllers/adminController"); // Use adminController
// const authController = require("../controllers/authController"); 


// const multer = require('multer');
// const upload = multer({ dest: 'public/uploads/' });

// // Upload profile picture
// router.post('/profile/:userId/upload', upload.single('profile_picture'), adminController.uploadProfilePicture);// Only for public doctors

// console.log("✅ DOCTOR ROUTES LOADED");

// // Public endpoint for patients to view doctors (from authController)
// router.get("/", authController.getPublicDoctors);

// // Get doctor details by user ID (from adminController)
// router.get("/:userId", adminController.getDoctorDetails);

// // Get doctor appointments (from adminController)
// router.get("/:userId/appointments", adminController.getDoctorAppointments);

// // Get doctor profile (from adminController)
// router.get("/profile/:userId", adminController.getDoctorProfile);

// // Update profile picture (from adminController)
// router.put("/profile/:userId/picture", adminController.updateProfilePicture);

// // Update doctor profile (from adminController)
// router.put("/profile/:userId", adminController.updateDoctorProfile);

// module.exports = router;



const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const authController = require("../controllers/authController");

console.log("✅ DOCTOR ROUTES LOADED");

// Public endpoint for patients to view doctors
router.get("/", authController.getPublicDoctors);

// Get doctor details by user ID
router.get("/:userId", adminController.getDoctorDetails);

// Get doctor appointments
router.get("/:userId/appointments", adminController.getDoctorAppointments);

// Get doctor profile
router.get("/profile/:userId", adminController.getDoctorProfile);

// Update profile picture (URL update - for manual URL entry)
router.put("/profile/:userId/picture", adminController.updateProfilePicture);

// Upload profile picture (file upload)
router.post(
  "/profile/:userId/upload",
  adminController.upload.single('profile_picture'),
  adminController.uploadProfilePicture
);

// Update doctor profile
router.put("/profile/:userId", adminController.updateDoctorProfile);

module.exports = router;