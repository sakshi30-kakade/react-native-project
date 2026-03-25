// src/lib/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://192.168.1.63:5000/api",
  headers: {
    "Content-Type": "application/json"
  }
});

// Auth APIs
export const loginUser = (data) => {
  return api.post("/login", data);
};

export const registerUser = (data) => {
  return api.post("/register", data);
};

// Add these with your existing imports/exports

// Admin APIs - Doctor Management
export const addDoctor = (doctorData) => {
  return api.post("/admin/doctors", doctorData);
};

export const getDoctors = () => {
  return api.get("/admin/doctors");
};

export const updateDoctor = (id, doctorData) => {
  return api.put(`/admin/doctors/${id}`, doctorData);
};

export const deleteDoctor = (id) => {
  return api.delete(`/admin/doctors/${id}`);
};

// Admin APIs - Patient Management (if needed)
export const getPatients = () => {
  return api.get("/admin/patients");
};

export const addPatient = (patientData) => {
  return api.post("/admin/patients", patientData);
};

// Appointment APIs (if needed)
export const getAppointments = () => {
  return api.get("/admin/appointments");  // ✅ CORRECT - matches your route
};

export const updateAppointmentStatus = (id, status) => {
  return api.patch(`/appointments/${id}`, { status });
};


// In your api.js
// In your src/lib/api.js
export const getDoctorDetails = (userId) => {
  return api.get(`/doctors/${userId}`);  // This matches /api/doctors/:userId
};

export const getDoctorAppointments = (userId) => {
  return api.get(`/doctors/${userId}/appointments`);  // This matches /api/doctors/:userId/appointments
};

export const bookAppointment = (appointmentData) => {
  return api.post("/patients", appointmentData); // Change this from "/appointments" to "/patients"
};

export const getPatientAppointments = (patientId) => {
  return api.get(`/patients/${patientId}/appointments`);
};

// Add this to your api.js - for patients to view doctors
export const getPublicDoctors = () => {
  return api.get("/doctors");  // Calls the public endpoint, not admin
};

// Keep your admin version for admin dashboard
export const getAdminDoctors = () => {
  return api.get("/admin/doctors");
};


// Get carousel images
export const getCarouselImages = () => {
  return api.get("/carousel");
};


// Get home video
export const getHomeVideo = () => {
  return api.get("/videos/home");
};

// Doctor Profile APIs
export const getDoctorProfile = (userId) => {
  return api.get(`/doctors/profile/${userId}`);
};

export const updateProfilePicture = (userId, pictureUrl) => {
  return api.put(`/doctors/profile/${userId}/picture`, { profile_picture: pictureUrl });
};

export const updateDoctorProfile = (userId, profileData) => {
  return api.put(`/doctors/profile/${userId}`, profileData);
};