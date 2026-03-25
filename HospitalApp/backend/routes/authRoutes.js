const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

console.log("AUTH ROUTES LOADED");

router.get("/test",(req,res)=>{
 res.send("Auth route working");
});

router.post("/login",authController.login);
router.post("/register",authController.registerPatient);

module.exports = router;




