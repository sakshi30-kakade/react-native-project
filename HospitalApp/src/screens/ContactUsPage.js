import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Linking,
} from "react-native";
import Icon from "../components/Icon";

const ContactUsPage = ({ navigation }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSendMessage = () => {
    if (!formData.name || !formData.email || !formData.message) {
      Alert.alert("Error", "Please fill all required fields");
      return;
    }

    // Here you would typically send the message to your backend
    Alert.alert(
      "Success",
      "Your message has been sent. We'll get back to you soon!",
      [
        {
          text: "OK",
          onPress: () => {
            setFormData({ name: "", email: "", subject: "", message: "" });
            navigation.goBack();
          },
        },
      ]
    );
  };

  const openMap = () => {
    const address = "Pune, Maharashtra, India";
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      address
    )}`;
    Linking.openURL(url);
  };

  const makePhoneCall = (phone) => {
    Linking.openURL(`tel:${phone}`);
  };

  const sendEmail = (email) => {
    Linking.openURL(`mailto:${email}`);
  };

  const openWebsite = () => {
    Linking.openURL("https://www.cityhospital.com");
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Contact Us</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Contact Info Cards */}
        <View style={styles.infoSection}>
          <TouchableOpacity style={styles.infoCard} onPress={() => makePhoneCall("+919876543210")}>
            <View style={[styles.infoIcon, { backgroundColor: "#E3F2FD" }]}>
              <Icon name="phone" size={24} color="#1976D2" />
            </View>
            <Text style={styles.infoLabel}>Call Us</Text>
            <Text style={styles.infoValue}>+91 98765 43210</Text>
            <Text style={styles.infoSubtext}>24/7 Emergency</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoCard} onPress={() => sendEmail("info@cityhospital.com")}>
            <View style={[styles.infoIcon, { backgroundColor: "#E8F5E9" }]}>
              <Icon name="email" size={24} color="#2E7D32" />
            </View>
            <Text style={styles.infoLabel}>Email Us</Text>
            <Text style={styles.infoValue}>info@cityhospital.com</Text>
            <Text style={styles.infoSubtext}>support@cityhospital.com</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoCard} onPress={openMap}>
            <View style={[styles.infoIcon, { backgroundColor: "#FFF3E0" }]}>
              <Icon name="location-on" size={24} color="#F57C00" />
            </View>
            <Text style={styles.infoLabel}>Visit Us</Text>
            <Text style={styles.infoValue}>Pune, Maharashtra</Text>
            <Text style={styles.infoSubtext}>India - 411001</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoCard} onPress={openWebsite}>
            <View style={[styles.infoIcon, { backgroundColor: "#FCE4EC" }]}>
              <Icon name="language" size={24} color="#C2185B" />
            </View>
            <Text style={styles.infoLabel}>Website</Text>
            <Text style={styles.infoValue}>www.cityhospital.com</Text>
            <Text style={styles.infoSubtext}>Visit for more info</Text>
          </TouchableOpacity>
        </View>

        {/* Map Preview */}
        <TouchableOpacity style={styles.mapPreview} onPress={openMap}>
          <View style={styles.mapPlaceholder}>
            <Icon name="map" size={50} color="#999" />
            <Text style={styles.mapText}>Tap to open in Google Maps</Text>
            <Text style={styles.mapAddress}>City Hospital, Pune, Maharashtra 411001</Text>
          </View>
        </TouchableOpacity>

        {/* Contact Form */}
        <View style={styles.formSection}>
          <Text style={styles.formTitle}>Send us a Message</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your full name"
              value={formData.name}
              onChangeText={(text) => setFormData({ ...formData, name: text })}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
              value={formData.email}
              onChangeText={(text) => setFormData({ ...formData, email: text })}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Subject</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter subject"
              value={formData.subject}
              onChangeText={(text) => setFormData({ ...formData, subject: text })}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Message *</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Type your message here..."
              multiline
              numberOfLines={4}
              value={formData.message}
              onChangeText={(text) => setFormData({ ...formData, message: text })}
            />
          </View>

          <TouchableOpacity style={styles.sendButton} onPress={handleSendMessage}>
            <Text style={styles.sendButtonText}>Send Message</Text>
            <Icon name="send" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Emergency Contact */}
        <View style={styles.emergencySection}>
          <View style={styles.emergencyHeader}>
            <Icon name="warning" size={24} color="#E74C3C" />
            <Text style={styles.emergencyTitle}>Emergency Contact</Text>
          </View>
          <Text style={styles.emergencyText}>
            For medical emergencies, please call our 24/7 emergency helpline:
          </Text>
          <TouchableOpacity
            style={styles.emergencyButton}
            onPress={() => makePhoneCall("+911234567890")}
          >
            <Icon name="ambulance" size={20} color="#fff" />
            <Text style={styles.emergencyButtonText}>Emergency: +91 12345 67890</Text>
          </TouchableOpacity>
        </View>

        {/* Business Hours */}
        <View style={styles.hoursSection}>
          <Text style={styles.hoursTitle}>Business Hours</Text>
          
          <View style={styles.hoursRow}>
            <Text style={styles.hoursDay}>Monday - Friday</Text>
            <Text style={styles.hoursTime}>9:00 AM - 8:00 PM</Text>
          </View>
          
          <View style={styles.hoursRow}>
            <Text style={styles.hoursDay}>Saturday</Text>
            <Text style={styles.hoursTime}>9:00 AM - 5:00 PM</Text>
          </View>
          
          <View style={styles.hoursRow}>
            <Text style={styles.hoursDay}>Sunday</Text>
            <Text style={styles.hoursTime}>10:00 AM - 2:00 PM</Text>
          </View>
          
          <View style={styles.hoursRow}>
            <Text style={styles.hoursDay}>Emergency</Text>
            <Text style={[styles.hoursTime, { color: "#E74C3C" }]}>24/7 Available</Text>
          </View>
        </View>

        {/* Social Media Links */}
        <View style={styles.socialSection}>
          <Text style={styles.socialTitle}>Follow Us</Text>
          <View style={styles.socialLinks}>
            <TouchableOpacity style={[styles.socialButton, { backgroundColor: "#3b5998" }]}>
              <Icon name="facebook" size={24} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.socialButton, { backgroundColor: "#00acee" }]}>
              <Icon name="twitter" size={24} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.socialButton, { backgroundColor: "#E4405F" }]}>
              <Icon name="instagram" size={24} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.socialButton, { backgroundColor: "#0077b5" }]}>
              <Icon name="linkedin" size={24} color="#fff" />
            </TouchableOpacity>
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
  infoSection: {
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 15,
    justifyContent: "space-between",
  },
  infoCard: {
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
  infoIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  infoLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
  },
  infoSubtext: {
    fontSize: 10,
    color: "#999",
    marginTop: 2,
  },
  mapPreview: {
    margin: 15,
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  mapPlaceholder: {
    height: 150,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
  },
  mapText: {
    fontSize: 14,
    color: "#4A90E2",
    marginTop: 8,
    fontWeight: "500",
  },
  mapAddress: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  formSection: {
    backgroundColor: "#fff",
    margin: 15,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    color: "#555",
    marginBottom: 5,
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    backgroundColor: "#fafafa",
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  sendButton: {
    backgroundColor: "#4A90E2",
    padding: 15,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  sendButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginRight: 8,
  },
  emergencySection: {
    backgroundColor: "#fff",
    margin: 15,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#FFEBEE",
    backgroundColor: "#FFF5F5",
  },
  emergencyHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  emergencyTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#E74C3C",
    marginLeft: 8,
  },
  emergencyText: {
    fontSize: 13,
    color: "#666",
    marginBottom: 15,
    lineHeight: 18,
  },
  emergencyButton: {
    backgroundColor: "#E74C3C",
    padding: 15,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  emergencyButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
    marginLeft: 8,
  },
  hoursSection: {
    backgroundColor: "#fff",
    margin: 15,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  hoursTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  hoursRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  hoursDay: {
    fontSize: 14,
    color: "#666",
  },
  hoursTime: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },
  socialSection: {
    backgroundColor: "#fff",
    margin: 15,
    marginTop: 0,
    marginBottom: 30,
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  socialTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  socialLinks: {
    flexDirection: "row",
    justifyContent: "center",
  },
  socialButton: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 8,
  },
});

export default ContactUsPage;