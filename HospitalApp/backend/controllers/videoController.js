const db = require("../config/db");

// Get home page video
exports.getHomeVideo = (req, res) => {
  const sql = "SELECT * FROM home_video WHERE is_active = true LIMIT 1";
  
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching video:", err);
      return res.status(500).json({ message: "Failed to fetch video" });
    }
    
    res.json({
      success: true,
      video: result[0] || null
    });
  });
};