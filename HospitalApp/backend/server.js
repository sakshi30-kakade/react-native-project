const express = require("express");
const cors = require("cors");
const path = require("path"); // ADD THIS LINE

const app = express();

app.use(cors());
app.use(express.json());

console.log("SERVER STARTED");

// connect database
require("./config/db");

// Serve static files (videos)
app.use('/videos', express.static(path.join(__dirname, 'public/videos')));

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));




// routes
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const patientRoutes = require("./routes/patientRoutes");
const carouselRoutes = require("./routes/carouselRoutes");
const videoRoutes = require("./routes/videoRoutes");

app.use("/api/videos", videoRoutes);
app.use("/api/carousel", carouselRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api", authRoutes);
app.use("/api/admin", adminRoutes);

// test route
app.get("/", (req,res)=>{
  res.send("Server Working");
});

app.listen(5000, ()=>{
  console.log("Server running on port 5000");
});