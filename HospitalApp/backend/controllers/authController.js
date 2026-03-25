const db = require("../config/db");
const bcrypt = require("bcryptjs");

// exports.registerPatient = async (req, res) => {
//   const { name, email, password } = req.body;

//   try {
//     // Hash password before storing
//     const bcrypt = require('bcryptjs');
//     const hashedPassword = await bcrypt.hash(password, 10);

//     const sql = "INSERT INTO users(name, email, password, role) VALUES(?, ?, ?, 'patient')";
    
//     db.query(sql, [name, email, hashedPassword], (err, result) => {
//       if (err) {
//         console.log(err);
//         return res.status(500).json({ message: "Registration failed" });
//       }
//       res.json({ 
//         success: true,
//         message: "Patient registered successfully" 
//       });
//     });
//   } catch (error) {
//     console.log(error);
//     res.status(500).json({ message: "Registration failed" });
//   }
// };

// exports.registerPatient = async (req, res) => {
//   const { name, email, password } = req.body;

//   try {
//     // Hash password before storing
//     const bcrypt = require('bcryptjs');
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Insert into users table
//     const userSql = "INSERT INTO users(name, email, password, role) VALUES(?, ?, ?, 'patient')";
    
//     db.query(userSql, [name, email, hashedPassword], (err, userResult) => {
//       if (err) {
//         console.log(err);
//         return res.status(500).json({ message: "Registration failed" });
//       }
      
//       const userId = userResult.insertId;
      
//       // Automatically create patient record
//       const patientSql = "INSERT INTO patients (user_id) VALUES (?)";
      
//       db.query(patientSql, [userId], (err, patientResult) => {
//         if (err) {
//           console.log(err);
//           // If patient insert fails, delete the user we just created
//           db.query("DELETE FROM users WHERE id = ?", [userId]);
//           return res.status(500).json({ message: "Registration failed" });
//         }
        
//         res.json({ 
//           success: true,
//           message: "Patient registered successfully" 
//         });
//       });
//     });
//   } catch (error) {
//     console.log(error);
//     res.status(500).json({ message: "Registration failed" });
//   }
// };

// DEBUG VERSION - Add this complete function
exports.registerPatient = async (req, res) => {
  console.log("📝 Registration request received:", req.body);
  
  const { name, email, password } = req.body;

  // Validate input
  if (!name || !email || !password) {
    console.log("❌ Missing fields:", { name, email, password });
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    // Hash password
    console.log("🔐 Hashing password...");
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("✅ Password hashed successfully");

    // Insert into users table
    const userSql = "INSERT INTO users(name, email, password, role) VALUES(?, ?, ?, 'patient')";
    console.log("📊 Executing SQL:", userSql);
    
    db.query(userSql, [name, email, hashedPassword], (err, userResult) => {
      if (err) {
        console.error("❌ Database error:", err);
        console.error("❌ Error code:", err.code);
        console.error("❌ Error message:", err.message);
        
        // Check for duplicate email error
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(400).json({ message: "Email already registered" });
        }
        return res.status(500).json({ message: "Registration failed: " + err.message });
      }
      
      console.log("✅ User inserted, ID:", userResult.insertId);
      const userId = userResult.insertId;
      
      // Create patient record
      const patientSql = "INSERT INTO patients (user_id) VALUES (?)";
      console.log("📊 Creating patient record for user_id:", userId);
      
      db.query(patientSql, [userId], (err, patientResult) => {
        if (err) {
          console.error("❌ Error creating patient record:", err);
          // Rollback - delete the user we just created
          db.query("DELETE FROM users WHERE id = ?", [userId]);
          return res.status(500).json({ message: "Registration failed: could not create patient record" });
        }
        
        console.log("✅ Patient record created, ID:", patientResult.insertId);
        
        res.status(201).json({ 
          success: true, 
          message: "Patient registered successfully",
          userId: userId
        });
      });
    });
  } catch (error) {
    console.error("❌ Registration error:", error);
    res.status(500).json({ message: "Registration failed: " + error.message });
  }
};

exports.login = (req, res) => {
  const { email, password } = req.body;
  
  console.log("Login attempt for email:", email);

  const sql = "SELECT * FROM users WHERE email = ?";
  
  db.query(sql, [email], async (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.length === 0) {
      console.log("User not found:", email);
      return res.status(401).json({ message: "Invalid Email or Password" });
    }

    const user = result[0];
    console.log("User found:", user.email, "Role:", user.role);
    console.log("Stored password:", user.password);
    
    try {
      let isMatch = false;
      
      // Check the password based on how it's stored
      if (user.password.startsWith('$2a$') || user.password.startsWith('$2b$')) {
        // It's a bcrypt hash
        console.log("Password is hashed, using bcrypt.compare");
        const bcrypt = require('bcryptjs');
        isMatch = await bcrypt.compare(password, user.password);
      } else {
        // It's plain text (like admin123)
        console.log("Password is plain text, doing direct comparison");
        isMatch = (password === user.password);
      }
      
      if (!isMatch) {
        console.log("Password mismatch for user:", user.email);
        return res.status(401).json({ message: "Invalid Email or Password" });
      }

      console.log("Login successful for:", user.email);
      // After successful login
res.json({
  success: true,
  message: "Login successful",
  user: {
    id: user.id,              // THIS IS CRITICAL
    name: user.name,
    email: user.email,
    role: user.role
  }
});
      
    } catch (compareError) {
      console.error("Password comparison error:", compareError);
      return res.status(500).json({ message: "Login failed" });
    }
  });
};

// Public endpoint for patients to view doctors - FIXED
exports.getPublicDoctors = (req, res) => {
  const sql = `
    SELECT u.id as user_id, u.name, d.specialty, d.qualification, d.experience 
    FROM users u
    JOIN doctors d ON u.id = d.user_id
    WHERE u.role = 'doctor' AND d.status = 'active'
    ORDER BY u.name
  `;
  
  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Failed to fetch doctors" });
    }
    
    // Map to return id as user_id for frontend
    const doctors = result.map(doc => ({
      id: doc.user_id,  // This is the user_id that frontend expects
      name: doc.name,
      specialty: doc.specialty,
      qualification: doc.qualification,
      experience: doc.experience
    }));
    
    res.json({
      success: true,
      doctors: doctors
    });
  });
};

// Get patient's appointments - FIXED VERSION
// Get patient appointments - FIXED VERSION
// exports.getPatientAppointments = (req, res) => {
//   const { patientId } = req.params;
  
//   console.log("🔍 Fetching appointments for patient user_id:", patientId);
  
//   // First, get the patient record ID
//   const getPatientRecordSql = "SELECT id FROM patients WHERE user_id = ?";
  
//   db.query(getPatientRecordSql, [patientId], (err, patientRows) => {
//     if (err) {
//       console.error("❌ Error finding patient record:", err);
//       return res.status(500).json({ message: "Database error" });
//     }
    
//     if (patientRows.length === 0) {
//       console.log("⚠️ No patient record found for user_id:", patientId);
//       return res.json({ success: true, appointments: [] });
//     }
    
//     const patientRecordId = patientRows[0].id;
//     console.log("✅ Found patient record ID:", patientRecordId);
    
//     // Now get appointments using the patient record ID
//     const sql = `
//       SELECT a.*, 
//              u.name as doctorName, 
//              d.specialty,
//              d.id as doctor_record_id
//       FROM appointments a
//       JOIN doctors d ON a.doctor_id = d.id
//       JOIN users u ON d.user_id = u.id
//       WHERE a.patient_id = ?
//       ORDER BY a.appointment_date DESC, a.appointment_time DESC
//     `;
    
//     db.query(sql, [patientRecordId], (err, result) => {
//       if (err) {
//         console.error("❌ Error fetching appointments:", err);
//         return res.status(500).json({ message: "Database error" });
//       }
      
//       console.log(`✅ Found ${result.length} appointments for patient`);
//       res.json({ 
//         success: true, 
//         appointments: result 
//       });
//     });
//   });
// };



// Get patient appointments - ENHANCED VERSION with more details
exports.getPatientAppointments = (req, res) => {
  const { patientId } = req.params;
  
  console.log("🔍 Fetching appointments for patient user_id:", patientId);
  
  // First, get the patient record ID
  const getPatientRecordSql = "SELECT id FROM patients WHERE user_id = ?";
  
  db.query(getPatientRecordSql, [patientId], (err, patientRows) => {
    if (err) {
      console.error("❌ Error finding patient record:", err);
      return res.status(500).json({ message: "Database error" });
    }
    
    if (patientRows.length === 0) {
      console.log("⚠️ No patient record found for user_id:", patientId);
      return res.json({ success: true, appointments: [] });
    }
    
    const patientRecordId = patientRows[0].id;
    console.log("✅ Found patient record ID:", patientRecordId);
    
    // Enhanced query with more patient and doctor details
    const sql = `
      SELECT 
        a.id,
        a.appointment_date,
        a.appointment_time,
        a.reason,
        a.status,
        a.notes,
        a.created_at,
        
        -- Doctor details
        u.name as doctorName,
        d.specialty,
        d.qualification as doctorQualification,
        d.experience as doctorExperience,
        
        -- Patient details (the patient themselves)
        pu.name as patientName,
        pu.email as patientEmail,
        p.date_of_birth,
        p.blood_group,
        p.emergency_contact,
        p.address as patientAddress
        
      FROM appointments a
      JOIN doctors d ON a.doctor_id = d.id
      JOIN users u ON d.user_id = u.id
      JOIN patients p ON a.patient_id = p.id
      JOIN users pu ON p.user_id = pu.id
      WHERE a.patient_id = ?
      ORDER BY 
        CASE 
          WHEN a.status = 'scheduled' THEN 1
          WHEN a.status = 'confirmed' THEN 2
          WHEN a.status = 'completed' THEN 3
          WHEN a.status = 'cancelled' THEN 4
          ELSE 5
        END,
        a.appointment_date DESC,
        a.appointment_time DESC
    `;
    
    db.query(sql, [patientRecordId], (err, result) => {
      if (err) {
        console.error("❌ Error fetching appointments:", err);
        return res.status(500).json({ message: "Database error" });
      }
      
      console.log(`✅ Found ${result.length} appointments for patient`);
      
      // Format the response
      const formattedAppointments = result.map(app => ({
        id: app.id,
        date: app.appointment_date,
        time: app.appointment_time,
        reason: app.reason || "General consultation",
        status: app.status,
        notes: app.notes,
        
        // Doctor info
        doctorName: app.doctorName,
        doctorSpecialty: app.specialty,
        doctorQualification: app.doctorQualification,
        doctorExperience: app.doctorExperience,
        
        // Patient info (the user themselves)
        patientName: app.patientName,
        patientEmail: app.patientEmail,
        patientAge: app.date_of_birth ? calculateAge(app.date_of_birth) : null,
        patientBloodGroup: app.blood_group,
        patientEmergencyContact: app.emergency_contact,
        patientAddress: app.patientAddress,
        
        // Timestamps
        bookedOn: app.created_at
      }));
      
      res.json({ 
        success: true, 
        appointments: formattedAppointments
      });
    });
  });
};

// Helper function to calculate age from date of birth
function calculateAge(dob) {
  const today = new Date();
  const birthDate = new Date(dob);
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}
/// FIXED - Simple working version
exports.bookAppointment = (req, res) => {
  const { patientId, doctorId, date, time, reason } = req.body;
  
  console.log("🔵 Received booking request:", { patientId, doctorId, date, time });
  
  // Check if we have patient record
  const findPatient = "SELECT id FROM patients WHERE user_id = ?";
  
  db.query(findPatient, [patientId], (err1, patientRes) => {
    if (err1) {
      console.error("❌ Patient query error:", err1);
      return res.status(500).json({ message: "Database error - patient" });
    }
    
    console.log("👤 Patient record:", patientRes);
    
    if (patientRes.length === 0) {
      // Create patient record if doesn't exist
      console.log("📝 Creating patient record...");
      db.query("INSERT INTO patients (user_id) VALUES (?)", [patientId], (err2, insertRes) => {
        if (err2) {
          console.error("❌ Failed to create patient:", err2);
          return res.status(500).json({ message: "Cannot create patient record" });
        }
        console.log("✅ Patient record created");
        // Continue with the new patient ID
        bookWithPatientId(insertRes.insertId, doctorId, date, time, reason, res);
      });
    } else {
      // Continue with existing patient ID
      bookWithPatientId(patientRes[0].id, doctorId, date, time, reason, res);
    }
  });
};

// Helper function to actually book appointment
function bookWithPatientId(patientRecordId, doctorId, date, time, reason, res) {
  console.log("🔍 Finding doctor record for user_id:", doctorId);
  
  const findDoctor = "SELECT id FROM doctors WHERE user_id = ?";
  
  db.query(findDoctor, [doctorId], (err3, doctorRes) => {
    if (err3) {
      console.error("❌ Doctor query error:", err3);
      return res.status(500).json({ message: "Database error - doctor" });
    }
    
    console.log("👨‍⚕️ Doctor record:", doctorRes);
    
    if (doctorRes.length === 0) {
      return res.status(400).json({ message: "Doctor not found in system" });
    }
    
    const doctorRecordId = doctorRes[0].id;
    
    // Insert the appointment
    const insertSQL = `INSERT INTO appointments 
      (patient_id, doctor_id, appointment_date, appointment_time, reason, status) 
      VALUES (?, ?, ?, ?, ?, 'scheduled')`;
    
    console.log("📅 Inserting with:", { patientRecordId, doctorRecordId, date, time });
    
    db.query(insertSQL, [patientRecordId, doctorRecordId, date, time, reason], (err4, result) => {
      if (err4) {
        console.error("❌ Insert error:", err4);
        console.error("❌ Error code:", err4.code);
        console.error("❌ Error message:", err4.message);
        return res.status(500).json({ 
          message: "Insert failed",
          details: err4.message 
        });
      }
      
      console.log("✅ SUCCESS! Appointment ID:", result.insertId);
      res.status(201).json({ 
        success: true, 
        message: "Appointment booked!",
        appointmentId: result.insertId 
      });
    });
  });
}