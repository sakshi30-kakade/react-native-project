import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Linking,
} from "react-native";
import Icon from "../components/Icon";

const AboutUsPage = ({ navigation }) => {
  const teamMembers = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      role: "Chief Medical Officer",
      qualification: "MD, Cardiology",
      experience: "20+ years",
      image: "https://randomuser.me/api/portraits/women/45.jpg",
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      role: "Head of Surgery",
      qualification: "MS, General Surgery",
      experience: "15+ years",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 3,
      name: "Dr. Priya Patel",
      role: "Pediatrics Head",
      qualification: "MD, Pediatrics",
      experience: "12+ years",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      id: 4,
      name: "Dr. Rajesh Kumar",
      role: "Orthopedic Specialist",
      qualification: "MS, Orthopedics",
      experience: "18+ years",
      image: "https://randomuser.me/api/portraits/men/22.jpg",
    },
  ];

  const achievements = [
    { id: 1, number: "25+", label: "Years of Excellence" },
    { id: 2, number: "50+", label: "Expert Doctors" },
    { id: 3, number: "10k+", label: "Happy Patients" },
    { id: 4, number: "24/7", label: "Emergency Care" },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>About Us</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.logoContainer}>
            <Icon name="local-hospital" size={60} color="#4A90E2" />
          </View>
          <Text style={styles.hospitalName}>City Hospital</Text>
          <Text style={styles.tagline}>Caring for Life, Committed to Excellence</Text>
        </View>

        {/* Our Story */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Story</Text>
          <Text style={styles.sectionText}>
            Founded in 1995, City Hospital has grown from a small clinic to one of the most 
            trusted healthcare institutions in the region. With a mission to provide 
            compassionate, accessible, and high-quality healthcare to all, we have served 
            over 100,000 patients and continue to expand our services.
          </Text>
          <Text style={styles.sectionText}>
            Our journey began with just 10 beds and 5 doctors. Today, we have a state-of-the-art 
            facility with 200+ beds, 50+ specialist doctors, and advanced medical technology 
            to serve our community better.
          </Text>
        </View>

        {/* Mission & Vision */}
        <View style={styles.missionContainer}>
          <View style={styles.missionCard}>
            <View style={styles.missionIcon}>
              <Icon name="visibility" size={30} color="#4A90E2" />
            </View>
            <Text style={styles.missionTitle}>Our Vision</Text>
            <Text style={styles.missionText}>
              To be the most trusted healthcare provider, known for clinical excellence 
              and compassionate patient care.
            </Text>
          </View>

          <View style={styles.missionCard}>
            <View style={styles.missionIcon}>
              <Icon name="flag" size={30} color="#4A90E2" />
            </View>
            <Text style={styles.missionTitle}>Our Mission</Text>
            <Text style={styles.missionText}>
              To provide accessible, affordable, and high-quality healthcare services 
              with empathy and innovation.
            </Text>
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.achievementsSection}>
          <Text style={styles.sectionTitle}>Our Achievements</Text>
          <View style={styles.achievementsGrid}>
            {achievements.map((item) => (
              <View key={item.id} style={styles.achievementCard}>
                <Text style={styles.achievementNumber}>{item.number}</Text>
                <Text style={styles.achievementLabel}>{item.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Our Team */}
        <View style={styles.teamSection}>
          <Text style={styles.sectionTitle}>Our Leadership Team</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {teamMembers.map((member) => (
              <View key={member.id} style={styles.teamCard}>
                <Image source={{ uri: member.image }} style={styles.teamImage} />
                <Text style={styles.teamName}>{member.name}</Text>
                <Text style={styles.teamRole}>{member.role}</Text>
                <Text style={styles.teamQualification}>{member.qualification}</Text>
                <Text style={styles.teamExperience}>{member.experience}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Values */}
        <View style={styles.valuesSection}>
          <Text style={styles.sectionTitle}>Our Core Values</Text>
          <View style={styles.valuesGrid}>
            <View style={styles.valueItem}>
              <Icon name="favorite" size={30} color="#FF6B6B" />
              <Text style={styles.valueText}>Compassion</Text>
            </View>
            <View style={styles.valueItem}>
              <Icon name="verified" size={30} color="#4ECDC4" />
              <Text style={styles.valueText}>Excellence</Text>
            </View>
            <View style={styles.valueItem}>
              <Icon name="handshake" size={30} color="#FFB347" />
              <Text style={styles.valueText}>Integrity</Text>
            </View>
            <View style={styles.valueItem}>
              <Icon name="groups" size={30} color="#A8E6CF" />
              <Text style={styles.valueText}>Teamwork</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  placeholder: {
    width: 34,
  },
  heroSection: {
    alignItems: "center",
    padding: 30,
    backgroundColor: "#fff",
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  hospitalName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  tagline: {
    fontSize: 14,
    color: "#666",
    fontStyle: "italic",
  },
  section: {
    padding: 20,
    backgroundColor: "#fff",
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  sectionText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 22,
    marginBottom: 10,
  },
  missionContainer: {
    flexDirection: "row",
    padding: 20,
    gap: 15,
  },
  missionCard: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  missionIcon: {
    alignItems: "center",
    marginBottom: 10,
  },
  missionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginBottom: 8,
  },
  missionText: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
    lineHeight: 18,
  },
  achievementsSection: {
    padding: 20,
    backgroundColor: "#fff",
    marginTop: 10,
  },
  achievementsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  achievementCard: {
    width: "48%",
    backgroundColor: "#f8f9fa",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 15,
  },
  achievementNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#4A90E2",
    marginBottom: 5,
  },
  achievementLabel: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
  teamSection: {
    padding: 20,
    backgroundColor: "#fff",
    marginTop: 10,
  },
  teamCard: {
    width: 150,
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 15,
    marginRight: 15,
    alignItems: "center",
  },
  teamImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  teamName: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
  },
  teamRole: {
    fontSize: 12,
    color: "#4A90E2",
    marginTop: 2,
    textAlign: "center",
  },
  teamQualification: {
    fontSize: 10,
    color: "#666",
    marginTop: 2,
    textAlign: "center",
  },
  teamExperience: {
    fontSize: 10,
    color: "#999",
    marginTop: 2,
  },
  valuesSection: {
    padding: 20,
    backgroundColor: "#fff",
    marginTop: 10,
    marginBottom: 20,
  },
  valuesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  valueItem: {
    width: "48%",
    alignItems: "center",
    marginBottom: 20,
  },
  valueText: {
    fontSize: 14,
    color: "#333",
    marginTop: 8,
    fontWeight: "500",
  },
});

export default AboutUsPage;