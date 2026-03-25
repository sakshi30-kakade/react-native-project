import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Modal,
  TextInput,
  ScrollView,
  Dimensions,
} from "react-native";
import Icon from "../components/Icon";
import * as ImagePicker from "react-native-image-picker";
import { getDoctorProfile, updateProfilePicture, updateDoctorProfile } from "../lib/api";

const { width, height } = Dimensions.get("window");

const DoctorProfileCard = ({ userId }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [fullScreenImageVisible, setFullScreenImageVisible] = useState(false);
  
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    phone: "",
    specialty: "",
    qualification: "",
    experience: "",
    bio: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await getDoctorProfile(userId);
      setProfile(response.data.doctor);
      setEditForm({
        name: response.data.doctor.name || "",
        email: response.data.doctor.email || "",
        phone: response.data.doctor.phone || "",
        specialty: response.data.doctor.specialty || "",
        qualification: response.data.doctor.qualification || "",
        experience: response.data.doctor.experience?.toString() || "",
        bio: response.data.doctor.bio || "",
      });
    } catch (error) {
      console.error("Error fetching profile:", error);
      Alert.alert("Error", "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const handleChangeProfilePicture = () => {
    ImagePicker.launchImageLibrary(
      {
        mediaType: "photo",
      quality: 0.5,  // Reduce from 0.7 to 0.5
      maxWidth: 500,  // Limit image width
      maxHeight: 500, // Limit image height
      includeBase64: true,
      },
      async (response) => {
        if (response.didCancel) {
          console.log("User cancelled image picker");
        } else if (response.error) {
          console.log("ImagePicker Error: ", response.error);
          Alert.alert("Error", "Failed to pick image");
        } else if (response.assets && response.assets[0]) {
          const imageData = response.assets[0];
          const base64String = `data:${imageData.type};base64,${imageData.base64}`;
          await uploadProfilePicture(base64String);
        }
      }
    );
  };

  const uploadProfilePicture = async (base64Image) => {
    try {
      setUploadingImage(true);
      const response = await updateProfilePicture(userId, base64Image);
      if (response.data.success) {
        setProfile({ ...profile, profile_picture: base64Image });
        Alert.alert("Success", "Profile picture updated successfully!");
      } else {
        Alert.alert("Error", response.data.message || "Failed to update image");
      }
    } catch (error) {
      console.error("Error uploading image:", error);
      Alert.alert("Error", "Failed to upload image");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleUpdateProfile = async () => {
    setUpdating(true);
    try {
      await updateDoctorProfile(userId, editForm);
      Alert.alert("Success", "Profile updated successfully");
      setEditModalVisible(false);
      fetchProfile();
    } catch (error) {
      console.error("Error updating profile:", error);
      Alert.alert("Error", "Failed to update profile");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4A90E2" />
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Failed to load profile</Text>
      </View>
    );
  }

  return (
    <View>
      {/* Profile Card */}
      <View style={styles.card}>
        {/* Profile Image - Now clickable */}
        <View style={styles.imageContainer}>
          <TouchableOpacity 
            onPress={() => {
              if (profile.profile_picture) {
                setFullScreenImageVisible(true);
              } else {
                Alert.alert("No Photo", "Profile picture not available");
              }
            }}
            activeOpacity={0.9}
          >
            {profile.profile_picture ? (
              <Image
                source={{ uri: profile.profile_picture }}
                style={styles.profileImage}
                resizeMode="cover"
              />
            ) : (
              <View style={[styles.profileImage, styles.avatarPlaceholder]}>
                <Text style={styles.avatarText}>
                  {profile.name?.charAt(0).toUpperCase() || 'D'}
                </Text>
              </View>
            )}
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.editImageBtn} 
            onPress={handleChangeProfilePicture}
            disabled={uploadingImage}
          >
            {uploadingImage ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Icon name="camera-alt" size={20} color="#fff" />
            )}
          </TouchableOpacity>
        </View>

        {/* Doctor Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.doctorName}>Dr. {profile.name}</Text>
          <Text style={styles.specialty}>{profile.specialty || "General Medicine"}</Text>
          
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{profile.experience || 0}+</Text>
              <Text style={styles.statLabel}>Years</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{profile.qualification || "MBBS"}</Text>
              <Text style={styles.statLabel}>Qualification</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <Icon name="email" size={16} color="#666" />
            <Text style={styles.detailText}>{profile.email}</Text>
          </View>
          
          {profile.phone && (
            <View style={styles.detailRow}>
              <Icon name="phone" size={16} color="#666" />
              <Text style={styles.detailText}>{profile.phone}</Text>
            </View>
          )}
          
          {profile.bio && (
            <View style={styles.bioContainer}>
              <Text style={styles.bioText}>{profile.bio}</Text>
            </View>
          )}
          
          <TouchableOpacity 
            style={styles.editProfileBtn}
            onPress={() => setEditModalVisible(true)}
          >
            <Icon name="edit" size={18} color="#4A90E2" />
            <Text style={styles.editProfileText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Full Screen Image Modal */}
      <Modal
        visible={fullScreenImageVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setFullScreenImageVisible(false)}
      >
        <View style={styles.fullScreenContainer}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setFullScreenImageVisible(false)}
          >
            <Icon name="close" size={30} color="#fff" />
          </TouchableOpacity>
          
          <TouchableOpacity
            activeOpacity={1}
            style={styles.fullScreenImageContainer}
            onPress={() => setFullScreenImageVisible(false)}
          >
            <Image
              source={{ uri: profile.profile_picture }}
              style={styles.fullScreenImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
          
          {/* <View style={styles.fullScreenInfo}>
            <Text style={styles.fullScreenName}>Dr. {profile.name}</Text>
            <Text style={styles.fullScreenSpecialty}>{profile.specialty || "Doctor"}</Text>
          </View> */}
        </View>
      </Modal>

      {/* Edit Profile Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={editModalVisible}
        onRequestClose={() => setEditModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Profile</Text>
              <TouchableOpacity onPress={() => setEditModalVisible(false)}>
                <Icon name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <ScrollView>
              <Text style={styles.modalLabel}>Full Name</Text>
              <TextInput
                style={styles.modalInput}
                value={editForm.name}
                onChangeText={(text) => setEditForm({...editForm, name: text})}
              />

              <Text style={styles.modalLabel}>Email</Text>
              <TextInput
                style={styles.modalInput}
                value={editForm.email}
                onChangeText={(text) => setEditForm({...editForm, email: text})}
                keyboardType="email-address"
              />

              <Text style={styles.modalLabel}>Phone</Text>
              <TextInput
                style={styles.modalInput}
                value={editForm.phone}
                onChangeText={(text) => setEditForm({...editForm, phone: text})}
                keyboardType="phone-pad"
              />

              <Text style={styles.modalLabel}>Specialty</Text>
              <TextInput
                style={styles.modalInput}
                value={editForm.specialty}
                onChangeText={(text) => setEditForm({...editForm, specialty: text})}
              />

              <Text style={styles.modalLabel}>Qualification</Text>
              <TextInput
                style={styles.modalInput}
                value={editForm.qualification}
                onChangeText={(text) => setEditForm({...editForm, qualification: text})}
              />

              <Text style={styles.modalLabel}>Experience (years)</Text>
              <TextInput
                style={styles.modalInput}
                value={editForm.experience}
                onChangeText={(text) => setEditForm({...editForm, experience: text})}
                keyboardType="numeric"
              />

              <Text style={styles.modalLabel}>Bio</Text>
              <TextInput
                style={[styles.modalInput, styles.textArea]}
                value={editForm.bio}
                onChangeText={(text) => setEditForm({...editForm, bio: text})}
                multiline
                numberOfLines={4}
              />
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity 
                style={styles.modalCancel} 
                onPress={() => setEditModalVisible(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalSave, updating && styles.disabledBtn]} 
                onPress={handleUpdateProfile}
                disabled={updating}
              >
                {updating ? (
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
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    margin: 15,
    padding: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  loadingContainer: {
    padding: 40,
    alignItems: "center",
  },
  errorContainer: {
    padding: 40,
    alignItems: "center",
  },
  errorText: {
    color: "#E74C3C",
    fontSize: 16,
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 15,
    position: "relative",
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#E3F2FD",
  },
  avatarPlaceholder: {
    backgroundColor: "#4A90E2",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#fff",
  },
  editImageBtn: {
    position: "absolute",
    bottom: 0,
    right: "35%",
    backgroundColor: "#4A90E2",
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  infoContainer: {
    alignItems: "center",
  },
  doctorName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  specialty: {
    fontSize: 14,
    color: "#4A90E2",
    marginBottom: 15,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  statItem: {
    alignItems: "center",
    paddingHorizontal: 15,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: "#e0e0e0",
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    color: "#666",
    marginLeft: 8,
  },
  bioContainer: {
    marginTop: 10,
    padding: 10,
    backgroundColor: "#f8f9fa",
    borderRadius: 8,
    width: "100%",
  },
  bioText: {
    fontSize: 13,
    color: "#666",
    textAlign: "center",
  },
  editProfileBtn: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 15,
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: "#4A90E2",
    borderRadius: 20,
  },
  editProfileText: {
    color: "#4A90E2",
    marginLeft: 5,
    fontWeight: "500",
  },
  // Full Screen Modal Styles
  fullScreenContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.95)",
    justifyContent: "center",
    alignItems: "center",
  },
  closeButton: {
    position: "absolute",
    top: 50,
    right: 20,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 25,
    padding: 8,
  },
  fullScreenImageContainer: {
    width: width,
    height: height * 0.7,
    justifyContent: "center",
    alignItems: "center",
  },
  fullScreenImage: {
    width: width,
    height: height * 0.6,
  },
  fullScreenInfo: {
    position: "absolute",
    bottom: 50,
    left: 0,
    right: 0,
    alignItems: "center",
    paddingHorizontal: 20,
  },
  fullScreenName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },
  fullScreenSpecialty: {
    fontSize: 16,
    color: "#ccc",
    marginTop: 5,
    textAlign: "center",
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
    fontSize: 15,
  },
  textArea: {
    height: 80,
    textAlignVertical: "top",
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
  disabledBtn: {
    opacity: 0.5,
  },
});

export default DoctorProfileCard;