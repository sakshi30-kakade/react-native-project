const db = require("../config/db");

// Get all active carousel images
exports.getCarouselImages = (req, res) => {
  const sql = `
    SELECT id, title, description, image_url, display_order 
    FROM carousel_images 
    WHERE is_active = true 
    ORDER BY display_order ASC
  `;
  
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching carousel images:", err);
      return res.status(500).json({ message: "Failed to fetch images" });
    }
    
    res.json({
      success: true,
      images: result
    });
  });
};