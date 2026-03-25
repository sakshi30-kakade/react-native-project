const db = require("../config/db");

const bcrypt = require("bcryptjs");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadDir = path.join(__dirname, '../public/uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads/')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'profile_' + req.params.userId + '_' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only images are allowed'));
    }
  }
});

exports.upload = upload;
/// Admin - Add Doctor
exports.addDoctor = (req, res) => {
  try {
    const { name, email, password, specialty, phone, qualification, experience } = req.body;
    
    // Check if doctor already exists in users table
    db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ message: "Database error" });
      }

      if (result.length > 0) {
        // Check if this user is already a doctor
        const existingUser = result[0];
        if (existingUser.role === 'doctor') {
          return res.status(400).json({ message: "Doctor with this email already exists" });
        } else {
          // User exists but is not a doctor (maybe a patient trying to become doctor?)
          return res.status(400).json({ message: "Email already registered as a different role" });
        }
      }
      
      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);
      
      // Insert into users table
      const userSql = "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'doctor')";
      
      db.query(userSql, [name, email, hashedPassword], (err, userResult) => {
        if (err) {
          console.log(err);
          return res.status(500).json({ message: "Failed to create doctor account" });
        }
        
        const userId = userResult.insertId;
        
        // Insert into doctors table - NOTE: name and email are NOT in doctors table
        // Your schema only has user_id, not name/email columns
        const doctorSql = `INSERT INTO doctors 
          (user_id, specialty, qualification, experience, status) 
          VALUES (?, ?, ?, ?, 'active')`;
        
        db.query(
          doctorSql, 
          [userId, specialty, qualification, experience || 0], 
          (err, doctorResult) => {
            if (err) {
              console.log(err);
              // Rollback - delete the user we just created
              db.query("DELETE FROM users WHERE id = ?", [userId]);
              return res.status(500).json({ message: "Failed to add doctor details" });
            }
            
            res.status(201).json({ 
              success: true,
              message: "Doctor added successfully",
              doctorId: userId 
            });
          }
        );
      });
    });
    
  } catch (error) {
    console.error("Error adding doctor:", error);
    res.status(500).json({ 
      success: false,
      message: error.message || "Server error" 
    });
  }
};

// Get all doctors (admin) - FIXED VERSION
exports.getDoctors = (req, res) => {
  console.log("🔍 Fetching all doctors for admin");
  
  const sql = `
    SELECT 
      u.id,
      u.name,
      u.email,
      d.specialty,
      d.qualification,
      d.experience,
      d.status
    FROM users u
    LEFT JOIN doctors d ON u.id = d.user_id
    WHERE u.role = 'doctor'
    ORDER BY u.name
  `;
  
  db.query(sql, (err, result) => {
    if (err) {
      console.error("❌ SQL Error in getDoctors:", err);
      return res.status(500).json({ 
        message: "Failed to fetch doctors",
        error: err.message 
      });
    }
    
    console.log(`✅ Found ${result.length} doctors`);
    res.json({
      success: true,
      doctors: result
    });
  });
};
// Delete doctor
exports.deleteDoctor = (req, res) => {
  const { id } = req.params;
  
  // First delete from doctors table, then from users table
  const deleteDoctorSql = "DELETE FROM doctors WHERE user_id = ?";
  
  db.query(deleteDoctorSql, [id], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Failed to delete doctor" });
    }
    
    const deleteUserSql = "DELETE FROM users WHERE id = ? AND role = 'doctor'";
    
    db.query(deleteUserSql, [id], (err, userResult) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to delete doctor" });
      }
      
      res.json({
        success: true,
        message: "Doctor deleted successfully"
      });
    });
  });
};

// Update doctor
exports.updateDoctor = (req, res) => {
  const { id } = req.params;
  const { name, specialty, phone, qualification, experience, status } = req.body;
  
  const sql = `UPDATE doctors 
               SET name = ?, specialty = ?, phone = ?, qualification = ?, experience = ?, status = ?
               WHERE user_id = ?`;
  
  db.query(sql, [name, specialty, phone, qualification, experience, status, id], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Failed to update doctor" });
    }
    
    res.json({
      success: true,
      message: "Doctor updated successfully"
    });
  });
};

// Get all patients (admin) - FIXED VERSION
exports.getPatients = (req, res) => {
  console.log("🔍 Fetching all patients for admin");
  
  const sql = `
    SELECT 
      u.id,
      u.name,
      u.email
    FROM users u
    WHERE u.role = 'patient'
    ORDER BY u.name
  `;
  
  db.query(sql, (err, result) => {
    if (err) {
      console.error("❌ Error fetching patients:", err);
      return res.status(500).json({ 
        message: "Failed to fetch patients",
        error: err.message 
      });
    }
    
    console.log(`✅ Found ${result.length} patients`);
    res.json({
      success: true,
      patients: result
    });
  });
};




// Get doctor details
exports.getDoctorDetails = (req, res) => {
  const { userId } = req.params;
  
  console.log("🔍 Fetching doctor details for user_id:", userId);
  
  const sql = `
    SELECT u.id, u.name, u.email, d.specialty, d.qualification, d.experience 
    FROM users u
    JOIN doctors d ON u.id = d.user_id
    WHERE u.id = ? AND u.role = 'doctor'
  `;
  
  db.query(sql, [userId], (err, result) => {
    if (err) {
      console.error("❌ Error fetching doctor details:", err);
      return res.status(500).json({ message: "Database error" });
    }
    
    if (result.length === 0) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    
    console.log("✅ Doctor details found");
    res.json({ doctor: result[0] });
  });
};

// Get doctor appointments - ENHANCED VERSION
exports.getDoctorAppointments = (req, res) => {
  const { userId } = req.params;
  
  console.log("🔍 Fetching appointments for doctor user_id:", userId);
  
  // First get the doctor record ID
  const getDoctorIdSql = "SELECT id FROM doctors WHERE user_id = ?";
  
  db.query(getDoctorIdSql, [userId], (err, doctorRows) => {
    if (err) {
      console.error("❌ Error finding doctor:", err);
      return res.status(500).json({ message: "Database error" });
    }
    
    if (doctorRows.length === 0) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    
    const doctorRecordId = doctorRows[0].id;
    console.log("✅ Found doctor record ID:", doctorRecordId);
    
    // Enhanced query with more patient details
    const sql = `
      SELECT 
        a.id,
        a.appointment_date,
        a.appointment_time,
        a.reason,
        a.status,
        a.notes,
        a.created_at,
        
        -- Patient details
        u.name as patient_name,
        u.email as patient_email,
        p.date_of_birth,
        p.blood_group,
        p.emergency_contact,
        p.address as patient_address,
        
        -- Calculate age from date of birth
        TIMESTAMPDIFF(YEAR, p.date_of_birth, CURDATE()) as patient_age
        
      FROM appointments a
      JOIN patients p ON a.patient_id = p.id
      JOIN users u ON p.user_id = u.id
      WHERE a.doctor_id = ?
      ORDER BY 
        CASE 
          WHEN a.status = 'scheduled' THEN 1
          WHEN a.status = 'confirmed' THEN 2
          WHEN a.status = 'completed' THEN 3
          WHEN a.status = 'cancelled' THEN 4
          ELSE 5
        END,
        a.appointment_date ASC,
        a.appointment_time ASC
    `;
    
    db.query(sql, [doctorRecordId], (err, result) => {
      if (err) {
        console.error("❌ Error fetching appointments:", err);
        return res.status(500).json({ message: "Database error" });
      }
      
      console.log(`✅ Found ${result.length} appointments for doctor`);
      
      // Format the response with additional calculated fields
      const formattedAppointments = result.map(app => ({
        id: app.id,
        patientName: app.patient_name,
        patientEmail: app.patient_email,
        patientAge: app.patient_age || null,
        patientBloodGroup: app.blood_group,
        patientEmergencyContact: app.emergency_contact,
        patientAddress: app.patient_address,
        date: app.appointment_date,
        time: app.appointment_time,
        reason: app.reason || "General consultation",
        status: app.status,
        notes: app.notes,
        bookedOn: app.created_at,
        
        // Format for today's view
        timeFormatted: formatTime(app.appointment_time),
        dateFormatted: formatDate(app.appointment_date),
        isToday: isToday(app.appointment_date)
      }));
      
      res.json({ 
        success: true, 
        appointments: formattedAppointments,
        stats: {
          total: formattedAppointments.length,
          today: formattedAppointments.filter(a => a.isToday).length,
          scheduled: formattedAppointments.filter(a => a.status === 'scheduled').length,
          completed: formattedAppointments.filter(a => a.status === 'completed').length
        }
      });
    });
  });
};

// Helper functions
function formatTime(time) {
  if (!time) return '';
  // Convert 24h format to 12h format if needed
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
}

function formatDate(date) {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { 
    weekday: 'short', 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
}

function isToday(date) {
  const today = new Date();
  const checkDate = new Date(date);
  return today.toDateString() === checkDate.toDateString();
}



exports.getAllAppointments = (req, res) => {
  console.log("🔍 Fetching all appointments for admin");
  
  const sql = `
    SELECT 
      a.id,
      a.appointment_date,
      a.appointment_time,
      a.reason,
      a.status,
      -- Patient name
      pu.name as patientName,
      -- Doctor name
      du.name as doctorName
    FROM appointments a
    LEFT JOIN patients p ON a.patient_id = p.id
    LEFT JOIN users pu ON p.user_id = pu.id
    LEFT JOIN doctors d ON a.doctor_id = d.id
    LEFT JOIN users du ON d.user_id = du.id
    ORDER BY a.appointment_date DESC, a.appointment_time DESC
  `;
  
  db.query(sql, (err, result) => {
    if (err) {
      console.error("❌ Error fetching appointments:", err);
      return res.status(500).json({ 
        message: "Failed to fetch appointments",
        error: err.message 
      });
    }
    
    console.log(`✅ Found ${result.length} appointments`);
    res.json({
      success: true,
      appointments: result
    });
  });
};


// Get doctor profile
exports.getDoctorProfile = (req, res) => {
  const { userId } = req.params;
  
  const sql = `
    SELECT u.id, u.name, u.email, 
           d.specialty, d.qualification, d.experience, 
           d.profile_picture, d.bio, d.phone, d.status
    FROM users u
    JOIN doctors d ON u.id = d.user_id
    WHERE u.id = ? AND u.role = 'doctor'
  `;
  
  db.query(sql, [userId], (err, result) => {
    if (err) {
      console.error("Error fetching doctor profile:", err);
      return res.status(500).json({ message: "Failed to fetch profile" });
    }
    
    if (result.length === 0) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    
    res.json({
      success: true,
      doctor: result[0]
    });
  });
};


exports.updateProfilePicture = (req, res) => {
  const { userId } = req.params;
  const { profile_picture } = req.body;
  
  const sql = "UPDATE doctors SET profile_picture = ? WHERE user_id = ?";
  
  db.query(sql, [profile_picture, userId], (err, result) => {
    if (err) {
      console.error("Error updating profile picture:", err);
      return res.status(500).json({ message: "Failed to update picture" });
    }
    
    res.json({
      success: true,
      message: "Profile picture updated successfully"
    });
  });
};



// Update doctor profile
exports.updateDoctorProfile = (req, res) => {
  const { userId } = req.params;
  const { name, email, phone, specialty, qualification, experience, bio } = req.body;
  
  // Update users table
  const updateUserSql = "UPDATE users SET name = ?, email = ? WHERE id = ?";
  
  db.query(updateUserSql, [name, email, userId], (err) => {
    if (err) {
      console.error("Error updating user:", err);
      return res.status(500).json({ message: "Failed to update profile" });
    }
    
    // Update doctors table
    const updateDoctorSql = `
      UPDATE doctors 
      SET specialty = ?, qualification = ?, experience = ?, bio = ?, phone = ?
      WHERE user_id = ?
    `;
    
    db.query(updateDoctorSql, [specialty, qualification, experience, bio, phone, userId], (err) => {
      if (err) {
        console.error("Error updating doctor:", err);
        return res.status(500).json({ message: "Failed to update profile" });
      }
      
      res.json({
        success: true,
        message: "Profile updated successfully"
      });
    });
  });
};




exports.uploadProfilePicture = (req, res) => {
  const { userId } = req.params;
  
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }
  
  const imageUrl = `http://192.168.1.63:5000/uploads/${req.file.filename}`;
  
  const sql = "UPDATE doctors SET profile_picture = ? WHERE user_id = ?";
  
  db.query(sql, [imageUrl, userId], (err, result) => {
    if (err) {
      console.error("Error updating profile picture:", err);
      return res.status(500).json({ message: "Failed to update picture" });
    }
    
    res.json({
      success: true,
      message: "Profile picture uploaded successfully",
      imageUrl: imageUrl
    });
  });
};