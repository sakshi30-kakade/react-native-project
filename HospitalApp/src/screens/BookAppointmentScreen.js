import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from "react-native";
import { getPublicDoctors, bookAppointment } from "../lib/api";

const BookAppointmentScreen = ({ route, navigation }) => {
  const { userId } = route.params;
  const [loading, setLoading] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [appointmentData, setAppointmentData] = useState({
    date: "",
    time: "",
    reason: "",
  });

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const response = await getPublicDoctors();
      
      setDoctors(response.data.doctors);
    } catch (error) {
      console.error("Error fetching doctors:", error);
      Alert.alert("Error", "Failed to load doctors");
    } finally {
      setLoading(false);
    }
  };

  const handleBookAppointment = async () => {
    if (!selectedDoctor) {
      Alert.alert("Error", "Please select a doctor");
      return;
    }
    if (!appointmentData.date || !appointmentData.time) {
      Alert.alert("Error", "Please enter date and time");
      return;
    }

    try {
      setLoading(true);
      await bookAppointment({
        patientId: userId,
        doctorId: selectedDoctor.id,
        date: appointmentData.date,
        time: appointmentData.time,
        reason: appointmentData.reason || "General consultation",
      });
      
      Alert.alert("Success", "Appointment booked successfully!", [
        { text: "OK", onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      console.error("Error booking appointment:", error);
      Alert.alert("Error", "Failed to book appointment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Book Appointment</Text>

      {/* Doctors List */}
      <Text style={styles.sectionTitle}>Select Doctor</Text>
      {loading && <ActivityIndicator size="large" color="#4A90E2" />}
      
      {doctors.map((doctor) => (
        <TouchableOpacity
          key={doctor.id}
          style={[
            styles.doctorCard,
            selectedDoctor?.id === doctor.id && styles.selectedDoctor,
          ]}
          onPress={() => setSelectedDoctor(doctor)}
        >
          <View style={styles.doctorInfo}>
            <Text style={styles.doctorName}>{doctor.name}</Text>
            <Text style={styles.doctorSpecialty}>{doctor.specialty}</Text>
            <Text style={styles.doctorExperience}>{doctor.experience} years experience</Text>
          </View>
          {selectedDoctor?.id === doctor.id && (
            <Text style={styles.selectedMark}>✓</Text>
          )}
        </TouchableOpacity>
      ))}

      {/* Appointment Details */}
      <Text style={styles.sectionTitle}>Appointment Details</Text>
      
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., 2024-03-25"
          value={appointmentData.date}
          onChangeText={(text) => setAppointmentData({...appointmentData, date: text})}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Time</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., 10:30 AM"
          value={appointmentData.time}
          onChangeText={(text) => setAppointmentData({...appointmentData, time: text})}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Reason (Optional)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Reason for visit"
          multiline
          numberOfLines={3}
          value={appointmentData.reason}
          onChangeText={(text) => setAppointmentData({...appointmentData, reason: text})}
        />
      </View>

      <TouchableOpacity
        style={[styles.bookBtn, loading && styles.disabledBtn]}
        onPress={handleBookAppointment}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.bookBtnText}>Confirm Booking</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f7fa",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginTop: 20,
    marginBottom: 10,
  },
  doctorCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  selectedDoctor: {
    borderColor: "#4A90E2",
    backgroundColor: "#f0f7ff",
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  doctorSpecialty: {
    fontSize: 14,
    color: "#4A90E2",
    marginTop: 2,
  },
  doctorExperience: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  selectedMark: {
    fontSize: 24,
    color: "#4A90E2",
    fontWeight: "bold",
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#555",
    marginBottom: 5,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
  },
  textArea: {
    height: 80,
    textAlignVertical: "top",
  },
  bookBtn: {
    backgroundColor: "#4A90E2",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 30,
  },
  disabledBtn: {
    opacity: 0.7,
  },
  bookBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default BookAppointmentScreen;