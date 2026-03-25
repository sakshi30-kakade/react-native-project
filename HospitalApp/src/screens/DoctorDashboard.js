

// import React, { useState, useEffect } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   ActivityIndicator,
//   Alert,
//   RefreshControl,
// } from "react-native";
// import { getDoctorDetails, getDoctorAppointments } from "../lib/api";

// const DoctorDashboard = ({ route, navigation }) => {
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [doctorData, setDoctorData] = useState(null);
//   const [appointments, setAppointments] = useState([]);
//   const [activeTab, setActiveTab] = useState("today");
  
//   const { userId } = route.params || {};
  
//   useEffect(() => {
//     fetchDoctorData();
//   }, []);
  
//   const fetchDoctorData = async () => {
//     try {
//       setLoading(true);
//       const doctorResponse = await getDoctorDetails(userId);
//       setDoctorData(doctorResponse.data.doctor);
      
//       const appointmentsResponse = await getDoctorAppointments(userId);
//       // Ensure appointments is an array
//       setAppointments(appointmentsResponse.data.appointments || []);
//     } catch (error) {
//       console.error("Error fetching doctor data:", error);
//       Alert.alert("Error", "Failed to load dashboard data");
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   const onRefresh = () => {
//     setRefreshing(true);
//     fetchDoctorData();
//   };

//   const getStatusColor = (status) => {
//     switch(status) {
//       case 'scheduled': return '#1976D2';
//       case 'confirmed': return '#2E7D32';
//       case 'completed': return '#388E3C';
//       case 'cancelled': return '#C62828';
//       default: return '#666';
//     }
//   };

//   const getStatusBgColor = (status) => {
//     switch(status) {
//       case 'scheduled': return '#E3F2FD';
//       case 'confirmed': return '#E8F5E9';
//       case 'completed': return '#E8F5E9';
//       case 'cancelled': return '#FFEBEE';
//       default: return '#F5F5F5';
//     }
//   };

//   const formatTime = (time) => {
//     if (!time) return '';
//     // Handle both string and time formats
//     const timeStr = String(time);
//     if (timeStr.includes(':')) {
//       const [hours, minutes] = timeStr.split(':');
//       const hour = parseInt(hours);
//       const ampm = hour >= 12 ? 'PM' : 'AM';
//       const hour12 = hour % 12 || 12;
//       return `${hour12}:${minutes} ${ampm}`;
//     }
//     return timeStr;
//   };

//   const isToday = (dateStr) => {
//     const today = new Date();
//     const appDate = new Date(dateStr);
//     return today.toDateString() === appDate.toDateString();
//   };

//   const handleViewPatientDetails = (appointment) => {
//     Alert.alert(
//       "Patient Details",
//       `Name: ${appointment.patientName}\n` +
//       `Time: ${formatTime(appointment.time)}\n` +
//       `Reason: ${appointment.reason || 'General consultation'}\n` +
//       `Status: ${appointment.status}`,
//       [{ text: "OK" }]
//     );
//   };

//   const handleStartConsultation = (appointment) => {
//     Alert.alert(
//       "Start Consultation",
//       `Start consultation with ${appointment.patientName}?`,
//       [
//         { text: "Cancel", style: "cancel" },
//         { 
//           text: "Start", 
//           onPress: () => {
//             // Here you would navigate to consultation screen
//             Alert.alert("Success", "Consultation started");
//           } 
//         }
//       ]
//     );
//   };

//   const renderTodayView = () => {
//     const todayAppointments = appointments.filter(a => isToday(a.date));
    
//     return (
//       <View style={styles.tabContent}>
//         <View style={styles.dateHeader}>
//           <Text style={styles.dateTitle}>Today's Appointments</Text>
//           <Text style={styles.dateSubtitle}>
//             {new Date().toLocaleDateString('en-US', { 
//               weekday: 'long', 
//               year: 'numeric', 
//               month: 'long', 
//               day: 'numeric' 
//             })}
//           </Text>
//         </View>

//         {todayAppointments.length === 0 ? (
//           <View style={styles.emptyState}>
//             <Text style={styles.emptyIcon}>📅</Text>
//             <Text style={styles.emptyText}>No appointments scheduled for today</Text>
//           </View>
//         ) : (
//           todayAppointments.map((item) => (
//             <TouchableOpacity 
//               key={item.id} 
//               style={styles.appointmentCard}
//               onPress={() => handleViewPatientDetails(item)}
//             >
//               <View style={styles.appointmentHeader}>
//                 <View style={styles.appointmentTime}>
//                   <Text style={styles.timeText}>{formatTime(item.time)}</Text>
//                 </View>
//                 <View style={[styles.statusBadge, { backgroundColor: getStatusBgColor(item.status) }]}>
//                   <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
//                     {item.status?.toUpperCase() || 'SCHEDULED'}
//                   </Text>
//                 </View>
//               </View>
              
//               <View style={styles.appointmentContent}>
//                 <View style={styles.patientInfo}>
//                   <Text style={styles.patientName}>{item.patientName}</Text>
//                   <Text style={styles.appointmentReason}>{item.reason || 'General consultation'}</Text>
//                 </View>
                
//                 {item.status === 'scheduled' && (
//                   <TouchableOpacity 
//                     style={styles.startBtn}
//                     onPress={() => handleStartConsultation(item)}
//                   >
//                     <Text style={styles.startBtnText}>Start</Text>
//                   </TouchableOpacity>
//                 )}
//               </View>
//             </TouchableOpacity>
//           ))
//         )}
//       </View>
//     );
//   };

//   const renderUpcomingView = () => {
//     const upcomingAppointments = appointments.filter(a => !isToday(a.date) && a.status !== 'completed');
    
//     return (
//       <View style={styles.tabContent}>
//         <Text style={styles.sectionTitle}>Upcoming Appointments</Text>
        
//         {upcomingAppointments.length === 0 ? (
//           <View style={styles.emptyState}>
//             <Text style={styles.emptyIcon}>📅</Text>
//             <Text style={styles.emptyText}>No upcoming appointments</Text>
//           </View>
//         ) : (
//           upcomingAppointments.map((item) => (
//             <TouchableOpacity 
//               key={item.id} 
//               style={styles.appointmentCard}
//               onPress={() => handleViewPatientDetails(item)}
//             >
//               <View style={styles.appointmentHeader}>
//                 <View>
//                   <Text style={styles.patientName}>{item.patientName}</Text>
//                   <Text style={styles.appointmentDate}>{new Date(item.date).toLocaleDateString()}</Text>
//                 </View>
//                 <View style={[styles.statusBadge, { backgroundColor: getStatusBgColor(item.status) }]}>
//                   <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
//                     {item.status?.toUpperCase()}
//                   </Text>
//                 </View>
//               </View>
              
//               <View style={styles.appointmentDetails}>
//                 <Text style={styles.appointmentTime}>Time: {formatTime(item.time)}</Text>
//                 <Text style={styles.appointmentReason}>Reason: {item.reason || 'General consultation'}</Text>
//               </View>
//             </TouchableOpacity>
//           ))
//         )}
//       </View>
//     );
//   };

//   const renderCompletedView = () => {
//     const completedAppointments = appointments.filter(a => a.status === 'completed');
    
//     return (
//       <View style={styles.tabContent}>
//         <Text style={styles.sectionTitle}>Completed Appointments</Text>
        
//         {completedAppointments.length === 0 ? (
//           <View style={styles.emptyState}>
//             <Text style={styles.emptyIcon}>✅</Text>
//             <Text style={styles.emptyText}>No completed appointments</Text>
//           </View>
//         ) : (
//           completedAppointments.map((item) => (
//             <View key={item.id} style={[styles.appointmentCard, styles.completedCard]}>
//               <View style={styles.appointmentHeader}>
//                 <Text style={styles.patientName}>{item.patientName}</Text>
//                 <View style={[styles.statusBadge, { backgroundColor: getStatusBgColor(item.status) }]}>
//                   <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
//                     {item.status?.toUpperCase()}
//                   </Text>
//                 </View>
//               </View>
              
//               <View style={styles.appointmentDetails}>
//                 <Text style={styles.appointmentDate}>{new Date(item.date).toLocaleDateString()}</Text>
//                 <Text style={styles.appointmentTime}>Time: {formatTime(item.time)}</Text>
//                 <Text style={styles.appointmentReason}>Reason: {item.reason || 'General consultation'}</Text>
//               </View>
//             </View>
//           ))
//         )}
//       </View>
//     );
//   };

//   if (loading) {
//     return (
//       <View style={styles.loadingContainer}>
//         <ActivityIndicator size="large" color="#4A90E2" />
//       </View>
//     );
//   }
  
//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <View>
//           <Text style={styles.doctorName}>Dr. {doctorData?.name}</Text>
//           <Text style={styles.specialty}>{doctorData?.specialty}</Text>
//         </View>
//         <View style={styles.statsBadge}>
//           <Text style={styles.statsText}>{appointments.length} Total</Text>
//         </View>
//       </View>

//       {/* Tab Navigation */}
//       <View style={styles.tabBar}>
//         <TouchableOpacity
//           style={[styles.tab, activeTab === 'today' && styles.activeTab]}
//           onPress={() => setActiveTab('today')}
//         >
//           <Text style={[styles.tabText, activeTab === 'today' && styles.activeTabText]}>Today</Text>
//         </TouchableOpacity>
        
//         <TouchableOpacity
//           style={[styles.tab, activeTab === 'upcoming' && styles.activeTab]}
//           onPress={() => setActiveTab('upcoming')}
//         >
//           <Text style={[styles.tabText, activeTab === 'upcoming' && styles.activeTabText]}>Upcoming</Text>
//         </TouchableOpacity>
        
//         <TouchableOpacity
//           style={[styles.tab, activeTab === 'completed' && styles.activeTab]}
//           onPress={() => setActiveTab('completed')}
//         >
//           <Text style={[styles.tabText, activeTab === 'completed' && styles.activeTabText]}>Completed</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Content */}
//       <ScrollView 
//         style={styles.content} 
//         showsVerticalScrollIndicator={false}
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//         }
//       >
//         {activeTab === 'today' && renderTodayView()}
//         {activeTab === 'upcoming' && renderUpcomingView()}
//         {activeTab === 'completed' && renderCompletedView()}
//       </ScrollView>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#f5f7fa",
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#f5f7fa",
//   },
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     backgroundColor: "#4A90E2",
//     padding: 20,
//     paddingTop: 50,
//   },
//   doctorName: {
//     fontSize: 24,
//     fontWeight: "bold",
//     color: "#fff",
//   },
//   specialty: {
//     fontSize: 16,
//     color: "#fff",
//     opacity: 0.9,
//     marginTop: 5,
//   },
//   statsBadge: {
//     backgroundColor: "rgba(255,255,255,0.2)",
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 20,
//   },
//   statsText: {
//     color: "#fff",
//     fontWeight: "600",
//     fontSize: 14,
//   },
//   tabBar: {
//     flexDirection: "row",
//     backgroundColor: "#fff",
//     paddingHorizontal: 15,
//     paddingVertical: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: "#f0f0f0",
//   },
//   tab: {
//     flex: 1,
//     alignItems: "center",
//     paddingVertical: 8,
//     marginHorizontal: 5,
//     borderRadius: 20,
//   },
//   activeTab: {
//     backgroundColor: "#E3F2FD",
//   },
//   tabText: {
//     fontSize: 14,
//     color: "#666",
//     fontWeight: "600",
//   },
//   activeTabText: {
//     color: "#4A90E2",
//     fontWeight: "700",
//   },
//   content: {
//     flex: 1,
//     padding: 20,
//   },
//   tabContent: {
//     flex: 1,
//   },
//   dateHeader: {
//     marginBottom: 20,
//   },
//   dateTitle: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "#333",
//     marginBottom: 4,
//   },
//   dateSubtitle: {
//     fontSize: 14,
//     color: "#666",
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#333",
//     marginBottom: 15,
//   },
//   emptyState: {
//     alignItems: "center",
//     justifyContent: "center",
//     paddingVertical: 40,
//   },
//   emptyIcon: {
//     fontSize: 50,
//     marginBottom: 15,
//   },
//   emptyText: {
//     fontSize: 16,
//     color: "#999",
//   },
//   appointmentCard: {
//     backgroundColor: "#fff",
//     borderRadius: 12,
//     padding: 15,
//     marginBottom: 12,
//     elevation: 2,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.05,
//     shadowRadius: 2,
//   },
//   completedCard: {
//     opacity: 0.8,
//   },
//   appointmentHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 10,
//   },
//   appointmentTime: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   timeText: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#4A90E2",
//   },
//   statusBadge: {
//     paddingHorizontal: 10,
//     paddingVertical: 4,
//     borderRadius: 12,
//   },
//   statusText: {
//     fontSize: 11,
//     fontWeight: "600",
//   },
//   appointmentContent: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },
//   patientInfo: {
//     flex: 1,
//   },
//   patientName: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#333",
//     marginBottom: 4,
//   },
//   appointmentReason: {
//     fontSize: 13,
//     color: "#666",
//   },
//   appointmentDate: {
//     fontSize: 13,
//     color: "#666",
//     marginBottom: 2,
//   },
//   appointmentDetails: {
//     marginTop: 8,
//   },
//   startBtn: {
//     backgroundColor: "#4A90E2",
//     paddingHorizontal: 15,
//     paddingVertical: 6,
//     borderRadius: 15,
//     marginLeft: 10,
//   },
//   startBtnText: {
//     color: "#fff",
//     fontSize: 12,
//     fontWeight: "600",
//   },
// });

// export default DoctorDashboard;



import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from "react-native";
import { getDoctorAppointments } from "../lib/api";
import DoctorProfileCard from "../components/DoctorProfileCard";

const DoctorDashboard = ({ route, navigation }) => {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [activeTab, setActiveTab] = useState("today");
  
  const { userId } = route.params || {};

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const response = await getDoctorAppointments(userId);
      setAppointments(response.data.appointments || []);
    } catch (error) {
      console.error("Error fetching appointments:", error);
      Alert.alert("Error", "Failed to load appointments");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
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

  const formatTime = (time) => {
    if (!time) return '';
    const timeStr = String(time);
    if (timeStr.includes(':')) {
      const [hours, minutes] = timeStr.split(':');
      const hour = parseInt(hours);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const hour12 = hour % 12 || 12;
      return `${hour12}:${minutes} ${ampm}`;
    }
    return timeStr;
  };

  const isToday = (dateStr) => {
    const today = new Date();
    const appDate = new Date(dateStr);
    return today.toDateString() === appDate.toDateString();
  };

  const handleViewPatientDetails = (appointment) => {
    Alert.alert(
      "Patient Details",
      `Name: ${appointment.patientName}\n` +
      `Time: ${formatTime(appointment.time)}\n` +
      `Reason: ${appointment.reason || 'General consultation'}\n` +
      `Status: ${appointment.status}`,
      [{ text: "OK" }]
    );
  };

  const handleStartConsultation = (appointment) => {
    Alert.alert(
      "Start Consultation",
      `Start consultation with ${appointment.patientName}?`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Start", 
          onPress: () => {
            Alert.alert("Success", "Consultation started");
          } 
        }
      ]
    );
  };

  const renderTodayView = () => {
    const todayAppointments = appointments.filter(a => isToday(a.date));
    
    return (
      <View style={styles.tabContent}>
        <View style={styles.dateHeader}>
          <Text style={styles.dateTitle}>Today's Appointments</Text>
          <Text style={styles.dateSubtitle}>
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </Text>
        </View>

        {todayAppointments.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📅</Text>
            <Text style={styles.emptyText}>No appointments scheduled for today</Text>
          </View>
        ) : (
          todayAppointments.map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.appointmentCard}
              onPress={() => handleViewPatientDetails(item)}
            >
              <View style={styles.appointmentHeader}>
                <View style={styles.appointmentTime}>
                  <Text style={styles.timeText}>{formatTime(item.time)}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusBgColor(item.status) }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
                    {item.status?.toUpperCase() || 'SCHEDULED'}
                  </Text>
                </View>
              </View>
              
              <View style={styles.appointmentContent}>
                <View style={styles.patientInfo}>
                  <Text style={styles.patientName}>{item.patientName}</Text>
                  <Text style={styles.appointmentReason}>{item.reason || 'General consultation'}</Text>
                </View>
                
                {item.status === 'scheduled' && (
                  <TouchableOpacity 
                    style={styles.startBtn}
                    onPress={() => handleStartConsultation(item)}
                  >
                    <Text style={styles.startBtnText}>Start</Text>
                  </TouchableOpacity>
                )}
              </View>
            </TouchableOpacity>
          ))
        )}
      </View>
    );
  };

  const renderUpcomingView = () => {
    const upcomingAppointments = appointments.filter(a => !isToday(a.date) && a.status !== 'completed');
    
    return (
      <View style={styles.tabContent}>
        <Text style={styles.sectionTitle}>Upcoming Appointments</Text>
        
        {upcomingAppointments.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📅</Text>
            <Text style={styles.emptyText}>No upcoming appointments</Text>
          </View>
        ) : (
          upcomingAppointments.map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.appointmentCard}
              onPress={() => handleViewPatientDetails(item)}
            >
              <View style={styles.appointmentHeader}>
                <View>
                  <Text style={styles.patientName}>{item.patientName}</Text>
                  <Text style={styles.appointmentDate}>{new Date(item.date).toLocaleDateString()}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusBgColor(item.status) }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
                    {item.status?.toUpperCase()}
                  </Text>
                </View>
              </View>
              
              <View style={styles.appointmentDetails}>
                <Text style={styles.appointmentTime}>Time: {formatTime(item.time)}</Text>
                <Text style={styles.appointmentReason}>Reason: {item.reason || 'General consultation'}</Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </View>
    );
  };

  const renderCompletedView = () => {
    const completedAppointments = appointments.filter(a => a.status === 'completed');
    
    return (
      <View style={styles.tabContent}>
        <Text style={styles.sectionTitle}>Completed Appointments</Text>
        
        {completedAppointments.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>✅</Text>
            <Text style={styles.emptyText}>No completed appointments</Text>
          </View>
        ) : (
          completedAppointments.map((item) => (
            <View key={item.id} style={[styles.appointmentCard, styles.completedCard]}>
              <View style={styles.appointmentHeader}>
                <Text style={styles.patientName}>{item.patientName}</Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusBgColor(item.status) }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
                    {item.status?.toUpperCase()}
                  </Text>
                </View>
              </View>
              
              <View style={styles.appointmentDetails}>
                <Text style={styles.appointmentDate}>{new Date(item.date).toLocaleDateString()}</Text>
                <Text style={styles.appointmentTime}>Time: {formatTime(item.time)}</Text>
                <Text style={styles.appointmentReason}>Reason: {item.reason || 'General consultation'}</Text>
              </View>
            </View>
          ))
        )}
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4A90E2" />
      </View>
    );
  }
  
  return (
    <View style={styles.container}>
      {/* Doctor Profile Card */}
      <DoctorProfileCard userId={userId} />

      {/* Tab Navigation */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'today' && styles.activeTab]}
          onPress={() => setActiveTab('today')}
        >
          <Text style={[styles.tabText, activeTab === 'today' && styles.activeTabText]}>Today</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tab, activeTab === 'upcoming' && styles.activeTab]}
          onPress={() => setActiveTab('upcoming')}
        >
          <Text style={[styles.tabText, activeTab === 'upcoming' && styles.activeTabText]}>Upcoming</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tab, activeTab === 'completed' && styles.activeTab]}
          onPress={() => setActiveTab('completed')}
        >
          <Text style={[styles.tabText, activeTab === 'completed' && styles.activeTabText]}>Completed</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {activeTab === 'today' && renderTodayView()}
        {activeTab === 'upcoming' && renderUpcomingView()}
        {activeTab === 'completed' && renderCompletedView()}
      </ScrollView>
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
    backgroundColor: "#f5f7fa",
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
    marginHorizontal: 5,
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: "#E3F2FD",
  },
  tabText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "600",
  },
  activeTabText: {
    color: "#4A90E2",
    fontWeight: "700",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  tabContent: {
    flex: 1,
  },
  dateHeader: {
    marginBottom: 20,
  },
  dateTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  dateSubtitle: {
    fontSize: 14,
    color: "#666",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  emptyIcon: {
    fontSize: 50,
    marginBottom: 15,
  },
  emptyText: {
    fontSize: 16,
    color: "#999",
  },
  appointmentCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  completedCard: {
    opacity: 0.8,
  },
  appointmentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  appointmentTime: {
    flexDirection: "row",
    alignItems: "center",
  },
  timeText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#4A90E2",
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "600",
  },
  appointmentContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  patientInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  appointmentReason: {
    fontSize: 13,
    color: "#666",
  },
  appointmentDate: {
    fontSize: 13,
    color: "#666",
    marginBottom: 2,
  },
  appointmentDetails: {
    marginTop: 8,
  },
  startBtn: {
    backgroundColor: "#4A90E2",
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 15,
    marginLeft: 10,
  },
  startBtnText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});

export default DoctorDashboard;