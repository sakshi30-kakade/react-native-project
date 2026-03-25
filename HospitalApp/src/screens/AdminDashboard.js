import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from "react-native";

import Icon from '../components/Icon';
import { 
  addDoctor, 
  deleteDoctor, 
  getDoctors, 
  getPatients, 
  getAppointments 
} from '../lib/api';

const AdminDashboard = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState("overview");
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Real data states
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [stats, setStats] = useState({
    totalDoctors: 0,
    activeDoctors: 0,
    totalPatients: 0,
    todayAppointments: 0,
    pendingAppointments: 0,
    totalRevenue: "₹0",
  });

  // Form state for adding doctor
  const [newDoctor, setNewDoctor] = useState({
    name: "",
    email: "",
    password: "",
    specialty: "",
    phone: "",
    qualification: "",
    experience: "",
  });

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      
      // Fetch all data in parallel
      const [doctorsRes, patientsRes, appointmentsRes] = await Promise.all([
        getDoctors(),
        getPatients(),
        getAppointments()
      ]);

      console.log("Doctors data:", doctorsRes.data);
      console.log("Patients data:", patientsRes.data);
      console.log("Appointments data:", appointmentsRes.data);

      // Set data
      setDoctors(doctorsRes.data.doctors || []);
      setPatients(patientsRes.data.patients || []);
      setAppointments(appointmentsRes.data.appointments || []);

      // Calculate stats
      const activeDocs = (doctorsRes.data.doctors || []).filter(d => d.status === 'active').length;
      const today = new Date().toISOString().split('T')[0];
      const todayApps = (appointmentsRes.data.appointments || []).filter(
        a => a.appointment_date === today
      ).length;
      const pendingApps = (appointmentsRes.data.appointments || []).filter(
        a => a.status === 'pending'
      ).length;

      setStats({
        totalDoctors: doctorsRes.data.doctors?.length || 0,
        activeDoctors: activeDocs,
        totalPatients: patientsRes.data.patients?.length || 0,
        todayAppointments: todayApps,
        pendingAppointments: pendingApps,
        totalRevenue: "₹12,45,000", // You can calculate this from actual data
      });

    } catch (error) {
      console.error("Error fetching data:", error);
      Alert.alert("Error", "Failed to load dashboard data");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchAllData();
  };

  // Open Add Doctor modal
  const handleAddDoctor = () => {
    setSelectedAction("Add Doctor");
    setNewDoctor({
      name: "",
      email: "",
      password: "",
      specialty: "",
      phone: "",
      qualification: "",
      experience: "",
    });
    setModalVisible(true);
  };

  const handleSaveDoctor = async () => {
    // Validate form
    if (!newDoctor.name || !newDoctor.email || !newDoctor.password || !newDoctor.specialty) {
      Alert.alert("Error", "Please fill all required fields");
      return;
    }

    setLoading(true);
    try {
      console.log("Sending doctor data:", newDoctor);

      const response = await addDoctor({
        name: newDoctor.name,
        email: newDoctor.email,
        password: newDoctor.password,
        specialty: newDoctor.specialty,
        phone: newDoctor.phone,
        qualification: newDoctor.qualification,
        experience: parseInt(newDoctor.experience) || 0,
      });

      console.log("Response:", response.data);
      
      Alert.alert("Success", `Doctor ${newDoctor.name} created successfully!`);
      setModalVisible(false);
      fetchAllData(); // Refresh the list
      
    } catch (error) {
      console.error("Error creating doctor:", error);
      Alert.alert("Error", error.response?.data?.message || "Failed to create doctor account");
    } finally {
      setLoading(false);
    }
  };

  const handleEditDoctor = (doctor) => {
    setSelectedAction("Edit Doctor");
    setNewDoctor({
      name: doctor.name,
      email: doctor.email,
      password: "", // Don't populate password
      specialty: doctor.specialty,
      phone: doctor.phone,
      qualification: doctor.qualification || "",
      experience: doctor.experience?.toString() || "",
    });
    setModalVisible(true);
  };

  const handleDeleteDoctor = (id) => {
    Alert.alert(
      "Delete Doctor",
      "Are you sure you want to delete this doctor?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete", 
          onPress: async () => {
            try {
              await deleteDoctor(id);
              Alert.alert("Success", "Doctor deleted successfully");
              fetchAllData(); // Refresh the list
            } catch (error) {
              Alert.alert("Error", "Failed to delete doctor");
            }
          },
          style: "destructive"
        },
      ]
    );
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return '#2ECC71';
      case 'inactive': return '#E74C3C';
      case 'pending': return '#F39C12';
      default: return '#95A5A6';
    }
  };

  const renderOverview = () => (
    <ScrollView 
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Statistics Cards */}
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: "#E3F2FD" }]}>
            <Icon name="people" size={30} color="#1976D2" />
          </View>
          <Text style={styles.statNumber}>{stats.totalDoctors}</Text>
          <Text style={styles.statLabel}>Total Doctors</Text>
          <Text style={styles.statSubtext}>{stats.activeDoctors} Active</Text>
        </View>

        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: "#E8F5E9" }]}>
            <Icon name="person" size={30} color="#2E7D32" />
          </View>
          <Text style={styles.statNumber}>{stats.totalPatients}</Text>
          <Text style={styles.statLabel}>Total Patients</Text>
          <Text style={styles.statSubtext}>Registered</Text>
        </View>

        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: "#FFF3E0" }]}>
            <Icon name="event" size={30} color="#F57C00" />
          </View>
          <Text style={styles.statNumber}>{stats.todayAppointments}</Text>
          <Text style={styles.statLabel}>Today's Appointments</Text>
          <Text style={styles.statSubtext}>{stats.pendingAppointments} Pending</Text>
        </View>

        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: "#FCE4EC" }]}>
            <Icon name="account-balance-wallet" size={30} color="#C2185B" />
          </View>
          <Text style={styles.statNumber}>{stats.totalRevenue}</Text>
          <Text style={styles.statLabel}>Monthly Revenue</Text>
          <Text style={styles.statSubtext}>↑ 15% vs last month</Text>
        </View>
      </View>

      {/* Recent Appointments */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Appointments</Text>
          <TouchableOpacity onPress={() => setActiveTab("appointments")}>
            <Text style={styles.viewAllLink}>View All</Text>
          </TouchableOpacity>
        </View>

        {appointments.slice(0, 3).map((item) => (
          <View key={item.id} style={styles.appointmentItem}>
            <View style={styles.appointmentInfo}>
              <Text style={styles.appointmentPatient}>{item.patientName || 'Patient'}</Text>
              <Text style={styles.appointmentDoctor}>{item.doctorName || 'Doctor'}</Text>
              <View style={styles.appointmentMeta}>
                <Icon name="access-time" size={14} color="#666" />
                <Text style={styles.metaText}>
                  {item.appointment_date} at {item.appointment_time}
                </Text>
              </View>
            </View>
            <View style={[
              styles.statusBadge,
              { backgroundColor: 
                item.status === 'scheduled' ? '#E3F2FD' :
                item.status === 'completed' ? '#E8F5E9' :
                item.status === 'pending' ? '#FFF3E0' : '#FFEBEE'
              }
            ]}>
              <Text style={[
                styles.statusText,
                { color:
                  item.status === 'scheduled' ? '#1976D2' :
                  item.status === 'completed' ? '#2E7D32' :
                  item.status === 'pending' ? '#F57C00' : '#C62828'
                }
              ]}>
                {item.status?.toUpperCase() || 'SCHEDULED'}
              </Text>
            </View>
          </View>
        ))}

        {appointments.length === 0 && (
          <Text style={styles.noDataText}>No appointments yet</Text>
        )}
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsGrid}>
          <TouchableOpacity style={styles.quickAction} onPress={handleAddDoctor}>
            <Icon name="person-add" size={24} color="#4A90E2" />
            <Text style={styles.quickActionText}>Add Doctor</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.quickAction}>
            <Icon name="assignment-ind" size={24} color="#4A90E2" />
            <Text style={styles.quickActionText}>Add Patient</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.quickAction}>
            <Icon name="post-add" size={24} color="#4A90E2" />
            <Text style={styles.quickActionText}>New Schedule</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.quickAction}>
            <Icon name="assessment" size={24} color="#4A90E2" />
            <Text style={styles.quickActionText}>Reports</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );

  const renderDoctors = () => (
    <ScrollView
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>Manage Doctors ({doctors.length})</Text>
        <TouchableOpacity style={styles.addButton} onPress={handleAddDoctor}>
          <Icon name="add" size={20} color="#fff" />
          <Text style={styles.addButtonText}>Add Doctor</Text>
        </TouchableOpacity>
      </View>

      {doctors.length === 0 ? (
        <Text style={styles.noDataText}>No doctors found</Text>
      ) : (
        doctors.map((doctor) => (
          <View key={doctor.id} style={styles.listItem}>
            <View style={styles.listItemHeader}>
              <Text style={styles.itemName}>{doctor.name}</Text>
              <View style={styles.itemActions}>
                <TouchableOpacity onPress={() => handleEditDoctor(doctor)} style={styles.actionBtn}>
                  <Icon name="edit" size={20} color="#4A90E2" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDeleteDoctor(doctor.id)} style={styles.actionBtn}>
                  <Icon name="delete" size={20} color="#E74C3C" />
                </TouchableOpacity>
              </View>
            </View>
            
            <Text style={styles.itemSpecialty}>{doctor.specialty || 'General'}</Text>
            
            <View style={styles.itemDetails}>
              <View style={styles.detailItem}>
                <Icon name="email" size={14} color="#666" />
                <Text style={styles.detailText}>{doctor.email}</Text>
              </View>
              <View style={styles.detailItem}>
                <Icon name="phone" size={14} color="#666" />
                <Text style={styles.detailText}>{doctor.phone || 'N/A'}</Text>
              </View>
              <View style={styles.statsRow}>
                <View style={styles.stat}>
                  <Icon name="star" size={14} color="#FFD700" />
                  <Text style={styles.statDetail}>{doctor.experience || 0} yrs</Text>
                </View>
                <View style={[
                  styles.statusDot,
                  { backgroundColor: doctor.status === 'active' ? '#2ECC71' : '#E74C3C' }
                ]} />
              </View>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );

  const renderPatients = () => (
    <ScrollView
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>Manage Patients ({patients.length})</Text>
      </View>

      {patients.length === 0 ? (
        <Text style={styles.noDataText}>No patients found</Text>
      ) : (
        patients.map((patient) => (
          <View key={patient.id} style={styles.listItem}>
            <View style={styles.listItemHeader}>
              <Text style={styles.itemName}>{patient.name}</Text>
            </View>
            
            <View style={styles.patientInfo}>
              <Text style={styles.patientDetail}>{patient.email}</Text>
            </View>
            
           
          </View>
        ))
      )}
    </ScrollView>
  );

  const renderAppointments = () => (
    <ScrollView
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>All Appointments ({appointments.length})</Text>
      </View>

      {appointments.length === 0 ? (
        <Text style={styles.noDataText}>No appointments found</Text>
      ) : (
        appointments.map((item) => (
          <View key={item.id} style={styles.appointmentCard}>
            <View style={styles.appointmentHeader}>
              <View>
                <Text style={styles.appointmentPatientName}>{item.patientName || 'Patient'}</Text>
                <Text style={styles.appointmentDoctorName}>{item.doctorName || 'Doctor'}</Text>
              </View>
              <View style={[
                styles.appointmentStatus,
                { backgroundColor: 
                  item.status === 'scheduled' ? '#E3F2FD' :
                  item.status === 'completed' ? '#E8F5E9' :
                  item.status === 'pending' ? '#FFF3E0' : '#FFEBEE'
                }
              ]}>
                <Text style={[
                  styles.appointmentStatusText,
                  { color:
                    item.status === 'scheduled' ? '#1976D2' :
                    item.status === 'completed' ? '#2E7D32' :
                    item.status === 'pending' ? '#F57C00' : '#C62828'
                  }
                ]}>
                  {item.status || 'scheduled'}
                </Text>
              </View>
            </View>

            <View style={styles.appointmentDetails}>
              <View style={styles.appointmentDetailItem}>
                <Icon name="event" size={16} color="#666" />
                <Text style={styles.appointmentDetailText}>{item.appointment_date}</Text>
              </View>
              <View style={styles.appointmentDetailItem}>
                <Icon name="access-time" size={16} color="#666" />
                <Text style={styles.appointmentDetailText}>{item.appointment_time}</Text>
              </View>
              <View style={styles.appointmentDetailItem}>
                <Icon name="local-hospital" size={16} color="#666" />
                <Text style={styles.appointmentDetailText}>{item.reason || 'Consultation'}</Text>
              </View>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );

  if (loading && !refreshing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4A90E2" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.adminName}>Admin</Text>
        </View>
        <TouchableOpacity style={styles.refreshBtn} onPress={onRefresh}>
          <Icon name="refresh" size={24} color="#4A90E2" />
        </TouchableOpacity>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "overview" && styles.activeTab]}
          onPress={() => setActiveTab("overview")}
        >
          <Text style={[styles.tabText, activeTab === "overview" && styles.activeTabText]}>Overview</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === "doctors" && styles.activeTab]}
          onPress={() => setActiveTab("doctors")}
        >
          <Text style={[styles.tabText, activeTab === "doctors" && styles.activeTabText]}>
            Doctors ({doctors.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === "patients" && styles.activeTab]}
          onPress={() => setActiveTab("patients")}
        >
          <Text style={[styles.tabText, activeTab === "patients" && styles.activeTabText]}>
            Patients ({patients.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === "appointments" && styles.activeTab]}
          onPress={() => setActiveTab("appointments")}
        >
          <Text style={[styles.tabText, activeTab === "appointments" && styles.activeTabText]}>
            Appointments ({appointments.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {activeTab === "overview" && renderOverview()}
        {activeTab === "doctors" && renderDoctors()}
        {activeTab === "patients" && renderPatients()}
        {activeTab === "appointments" && renderAppointments()}
      </View>

      {/* Add/Edit Doctor Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{selectedAction}</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Icon name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <ScrollView>
              <Text style={styles.modalLabel}>Full Name *</Text>
              <TextInput 
                style={styles.modalInput} 
                placeholder="Enter full name"
                value={newDoctor.name}
                onChangeText={(text) => setNewDoctor({...newDoctor, name: text})}
              />

              <Text style={styles.modalLabel}>Email *</Text>
              <TextInput 
                style={styles.modalInput} 
                placeholder="Enter email" 
                keyboardType="email-address"
                value={newDoctor.email}
                onChangeText={(text) => setNewDoctor({...newDoctor, email: text})}
              />

              <Text style={styles.modalLabel}>Password *</Text>
              <TextInput 
                style={styles.modalInput} 
                placeholder="Enter password"
                secureTextEntry
                value={newDoctor.password}
                onChangeText={(text) => setNewDoctor({...newDoctor, password: text})}
              />

              <Text style={styles.modalLabel}>Specialty *</Text>
              <TextInput 
                style={styles.modalInput} 
                placeholder="Enter specialty"
                value={newDoctor.specialty}
                onChangeText={(text) => setNewDoctor({...newDoctor, specialty: text})}
              />

              <Text style={styles.modalLabel}>Phone</Text>
              <TextInput 
                style={styles.modalInput} 
                placeholder="Enter phone number"
                keyboardType="phone-pad"
                value={newDoctor.phone}
                onChangeText={(text) => setNewDoctor({...newDoctor, phone: text})}
              />

              <Text style={styles.modalLabel}>Qualification</Text>
              <TextInput 
                style={styles.modalInput} 
                placeholder="Enter qualification"
                value={newDoctor.qualification}
                onChangeText={(text) => setNewDoctor({...newDoctor, qualification: text})}
              />

              <Text style={styles.modalLabel}>Experience (years)</Text>
              <TextInput 
                style={styles.modalInput} 
                placeholder="Enter experience"
                keyboardType="numeric"
                value={newDoctor.experience}
                onChangeText={(text) => setNewDoctor({...newDoctor, experience: text})}
              />
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.modalCancel} onPress={() => setModalVisible(false)}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalSave, loading && styles.disabledButton]} 
                onPress={handleSaveDoctor}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" size="small" />
                ) : (
                  <Text style={styles.modalSaveText}>Save</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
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
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  welcomeText: {
    fontSize: 14,
    color: "#666",
  },
  adminName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
  refreshBtn: {
    padding: 5,
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
  },
  tabText: {
    fontSize: 13,
    color: "#666",
    fontWeight: "600",
    textAlign: "center",
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: "#4A90E2",
  },
  activeTabText: {
    color: "#4A90E2",
    fontWeight: "700",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  statCard: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  statIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
  },
  statSubtext: {
    fontSize: 12,
    color: "#4A90E2",
    fontWeight: "500",
  },
  section: {
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  viewAllLink: {
    color: "#4A90E2",
    fontSize: 14,
    fontWeight: "500",
  },
  appointmentItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  appointmentInfo: {
    flex: 1,
  },
  appointmentPatient: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  appointmentDoctor: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  appointmentMeta: {
    flexDirection: "row",
    alignItems: "center",
  },
  metaText: {
    fontSize: 12,
    color: "#999",
    marginLeft: 5,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "600",
  },
  quickActionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  quickAction: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  quickActionText: {
    marginTop: 10,
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },
  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  listTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#4A90E2",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 5,
  },
  noDataText: {
    textAlign: "center",
    color: "#999",
    marginTop: 30,
    fontSize: 16,
  },
  listItem: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  listItemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  itemName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  itemActions: {
    flexDirection: "row",
  },
  actionBtn: {
    padding: 5,
    marginLeft: 10,
  },
  itemSpecialty: {
    fontSize: 14,
    color: "#4A90E2",
    fontWeight: "500",
    marginBottom: 10,
  },
  itemDetails: {
    marginTop: 10,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },
  detailText: {
    fontSize: 13,
    color: "#666",
    marginLeft: 8,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  stat: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 15,
  },
  statDetail: {
    fontSize: 12,
    color: "#666",
    marginLeft: 5,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  patientInfo: {
    marginBottom: 10,
  },
  patientDetail: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  appointmentCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  appointmentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  appointmentPatientName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  appointmentDoctorName: {
    fontSize: 14,
    color: "#666",
  },
  appointmentStatus: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  appointmentStatusText: {
    fontSize: 11,
    fontWeight: "600",
  },
  appointmentDetails: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  appointmentDetailItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 20,
    marginBottom: 5,
  },
  appointmentDetailText: {
    fontSize: 13,
    color: "#666",
    marginLeft: 5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: "90%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  modalLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
    marginTop: 15,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  modalFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  modalCancel: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginRight: 10,
  },
  modalCancelText: {
    color: "#666",
    fontSize: 16,
    fontWeight: "600",
  },
  modalSave: {
    flex: 1,
    backgroundColor: "#4A90E2",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginLeft: 10,
  },
  modalSaveText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  disabledButton: {
    opacity: 0.5,
  },
});

export default AdminDashboard;