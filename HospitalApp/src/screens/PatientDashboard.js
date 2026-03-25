import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  RefreshControl,  // This is the only place to import it
} from "react-native";
import { getPatientAppointments } from "../lib/api";

const PatientDashboard = ({ route, navigation }) => {
  const { userId } = route.params;
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
  try {
    setLoading(true);
    console.log("🔍 Fetching appointments for user:", userId);
    
    const response = await getPatientAppointments(userId);
    console.log("📊 Appointments response:", response.data);
    
    setAppointments(response.data.appointments || []);
    
    if (response.data.appointments && response.data.appointments.length === 0) {
      console.log("⚠️ No appointments found");
    }
  } catch (error) {
    console.error("❌ Error fetching appointments:", error);
    Alert.alert("Error", "Failed to load appointments");
  } finally {
    setLoading(false);
    setRefreshing(false);
  }
};
  const handleRefresh = () => {
    setRefreshing(true);
    fetchAppointments();
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'scheduled': return '#1976D2';
      case 'confirmed': return '#2E7D32';
      case 'completed': return '#388E3C';
      case 'cancelled': return '#C62828';
      default: return '#666';
    }
  };

  const getStatusBgColor = (status) => {
    switch(status) {
      case 'scheduled': return '#E3F2FD';
      case 'confirmed': return '#E8F5E9';
      case 'completed': return '#E8F5E9';
      case 'cancelled': return '#FFEBEE';
      default: return '#F5F5F5';
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4A90E2" />
      </View>
    );
  }

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.welcome}>My Appointments</Text>
        <TouchableOpacity
          style={styles.bookBtn}
          onPress={() => navigation.navigate("BookAppointmentScreen", { userId })}
        >
          <Text style={styles.bookBtnText}>+ Book New</Text>
        </TouchableOpacity>
      </View>

      {/* Stats Summary */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{appointments.length}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: "#1976D2" }]}>
            {appointments.filter(a => a.status === 'scheduled').length}
          </Text>
          <Text style={styles.statLabel}>Upcoming</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: "#2E7D32" }]}>
            {appointments.filter(a => a.status === 'completed').length}
          </Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
      </View>

      {/* Appointments List */}
      {appointments.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📅</Text>
          <Text style={styles.emptyText}>No appointments yet</Text>
          <TouchableOpacity 
            style={styles.emptyButton}
            onPress={() => navigation.navigate("BookAppointmentScreen", { userId })}
          >
            <Text style={styles.emptyButtonText}>Book Your First Appointment</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.listContainer}>
          <Text style={styles.sectionTitle}>Upcoming Appointments</Text>
          {appointments
            .filter(a => a.status === 'scheduled' || a.status === 'confirmed')
            .map((app) => (
              <View key={app.id} style={styles.appointmentCard}>
                <View style={styles.cardHeader}>
                  <Text style={styles.doctorName}>{app.doctorName}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: getStatusBgColor(app.status) }]}>
                    <Text style={[styles.statusText, { color: getStatusColor(app.status) }]}>
                      {app.status?.toUpperCase()}
                    </Text>
                  </View>
                </View>
                
                <Text style={styles.doctorSpecialty}>{app.specialty}</Text>
                
                <View style={styles.detailsContainer}>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailIcon}>📅</Text>
                    <Text style={styles.detailText}>{app.appointment_date}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailIcon}>⏰</Text>
                    <Text style={styles.detailText}>{app.appointment_time}</Text>
                  </View>
                  {app.reason && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailIcon}>💬</Text>
                      <Text style={styles.detailText}>{app.reason}</Text>
                    </View>
                  )}
                </View>
              </View>
            ))}

          {appointments.filter(a => a.status === 'completed').length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Past Appointments</Text>
              {appointments
                .filter(a => a.status === 'completed')
                .map((app) => (
                // In your PatientDashboard.js, update the appointment card to show more info
<View key={app.id} style={styles.appointmentCard}>
  <View style={styles.cardHeader}>
    <View>
      <Text style={styles.doctorName}>Dr. {app.doctorName}</Text>
      <Text style={styles.doctorSpecialty}>{app.doctorSpecialty}</Text>
    </View>
    <View style={[styles.statusBadge, { backgroundColor: getStatusBgColor(app.status) }]}>
      <Text style={[styles.statusText, { color: getStatusColor(app.status) }]}>
        {app.status?.toUpperCase()}
      </Text>
    </View>
  </View>
  
  <View style={styles.detailsContainer}>
    <View style={styles.detailRow}>
      <Text style={styles.detailIcon}>📅</Text>
      <Text style={styles.detailText}>Date: {app.date}</Text>
    </View>
    
    <View style={styles.detailRow}>
      <Text style={styles.detailIcon}>⏰</Text>
      <Text style={styles.detailText}>Time: {app.time}</Text>
    </View>
    
    <View style={styles.detailRow}>
      <Text style={styles.detailIcon}>💬</Text>
      <Text style={styles.detailText}>Reason: {app.reason}</Text>
    </View>
    
    {app.doctorQualification && (
      <View style={styles.detailRow}>
        <Text style={styles.detailIcon}>🎓</Text>
        <Text style={styles.detailText}>Dr. Qualification: {app.doctorQualification}</Text>
      </View>
    )}
    
    {app.doctorExperience && (
      <View style={styles.detailRow}>
        <Text style={styles.detailIcon}>⭐</Text>
        <Text style={styles.detailText}>Experience: {app.doctorExperience} years</Text>
      </View>
    )}
    
    {app.patientAge && (
      <View style={styles.detailRow}>
        <Text style={styles.detailIcon}>🎂</Text>
        <Text style={styles.detailText}>Age: {app.patientAge} years</Text>
      </View>
    )}
    
    {app.patientBloodGroup && (
      <View style={styles.detailRow}>
        <Text style={styles.detailIcon}>🩸</Text>
        <Text style={styles.detailText}>Blood Group: {app.patientBloodGroup}</Text>
      </View>
    )}
    
    <View style={styles.detailRow}>
      <Text style={styles.detailIcon}>📅</Text>
      <Text style={styles.detailText}>Booked on: {new Date(app.bookedOn).toLocaleDateString()}</Text>
    </View>
  </View>
</View>
                ))}
            </>
          )}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f7fa",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  welcome: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
  bookBtn: {
    backgroundColor: "#4A90E2",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
  },
  bookBtnText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
  statsContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
    margin: 15,
    padding: 15,
    borderRadius: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  statCard: {
    flex: 1,
    alignItems: "center",
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: "#e0e0e0",
  },
  statNumber: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  emptyText: {
    fontSize: 16,
    color: "#999",
    marginBottom: 20,
  },
  emptyButton: {
    backgroundColor: "#4A90E2",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
  },
  emptyButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  listContainer: {
    paddingHorizontal: 15,
    paddingBottom: 30,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginTop: 15,
    marginBottom: 10,
  },
  appointmentCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  completedCard: {
    opacity: 0.8,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  doctorSpecialty: {
    fontSize: 13,
    color: "#4A90E2",
    marginBottom: 10,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 10,
    fontWeight: "600",
  },
  detailsContainer: {
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    paddingTop: 10,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  detailIcon: {
    fontSize: 14,
    marginRight: 8,
    width: 20,
  },
  detailText: {
    fontSize: 13,
    color: "#666",
  },
  detailIcon: {
  fontSize: 16,
  marginRight: 10,
  width: 25,
},
detailText: {
  fontSize: 14,
  color: "#444",
  flex: 1,
},
detailsContainer: {
  marginTop: 10,
  paddingTop: 10,
  borderTopWidth: 1,
  borderTopColor: "#f0f0f0",
},
});

export default PatientDashboard;