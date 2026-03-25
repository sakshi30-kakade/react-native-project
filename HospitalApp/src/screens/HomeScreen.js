import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
} from "react-native";

// Import your custom Icon component (adjust the path if needed)
import Icon from '../components/Icon';
import ImageCarousel from '../components/ImageCarousel';
import HomeVideo from '../components/HomeVideo';

const HomeScreen = ({ navigation }) => {
  // Sample doctors data
  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      experience: "15+ years",
      rating: 4.8,
      image: "https://randomuser.me/api/portraits/women/45.jpg",
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Neurologist",
      experience: "12+ years",
      rating: 4.9,
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 3,
      name: "Dr. Priya Patel",
      specialty: "Pediatrician",
      experience: "10+ years",
      rating: 4.7,
      image: "https://randomuser.me/api/portraits/women/68.jpg",
    },
  ];

  // Sample reviews
  const reviews = [
    {
      id: 1,
      name: "Rahul Sharma",
      rating: 5,
      comment: "Excellent hospital with great doctors. Very clean and hygienic.",
      date: "2 days ago",
    },
    {
      id: 2,
      name: "Priya Desai",
      rating: 5,
      comment: "The staff is very cooperative. Dr. Sarah is amazing!",
      date: "1 week ago",
    },
    {
      id: 3,
      name: "Amit Kumar",
      rating: 4,
      comment: "Good facilities and quick service. Highly recommended.",
      date: "2 weeks ago",
    },
  ];

  // Render stars for rating (using simple text since FontAwesome isn't imported)
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Text key={i} style={{ fontSize: 16, color: "#FFD700", marginRight: 2 }}>
          {i <= rating ? "★" : "☆"}
        </Text>
      );
    }
    return stars;
  };

  return (
    <View style={styles.container}>
      {/* NAVBAR */}
      <View style={styles.navbar}>
        <View style={styles.navLeft}>
         
          <Text style={styles.logo}>City Hospital</Text>
        </View>

        <View style={styles.menu}>
          

          <TouchableOpacity style={styles.menuItem}
          onPress={() => navigation.navigate("About")}>
            <Text style={styles.link}>About</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}
          onPress={() => navigation.navigate("Contact")}>
            <Text style={styles.link}>Contact</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.loginBtn}
            onPress={() => navigation.navigate("Login")}
          >
            <Text style={styles.loginText}>Login</Text>
           
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HERO SECTION WITH BACKGROUND IMAGE */}
        <View style={styles.hero}>
          <Image
            source={{ uri: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" }}
            style={styles.heroImage}
          />
          <View style={styles.heroOverlay}>
            <Text style={styles.heroTitle}>
              Your Health Is Our Priority
            </Text>
            <Text style={styles.heroSubtitle}>
              Providing compassionate care with advanced medical technology
            </Text>
            
            {/* Search Bar */}
            <View style={styles.searchContainer}>
              <Icon name="search" size={20} color="#999" />
              <TextInput
                style={styles.searchInput}
                placeholder="Search doctors, departments..."
                placeholderTextColor="#999"
              />
            </View>

            {/* Stats */}
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>25+</Text>
                <Text style={styles.statLabel}>Years</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>50+</Text>
                <Text style={styles.statLabel}>Doctors</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>10k+</Text>
                <Text style={styles.statLabel}>Patients</Text>
              </View>
            </View>
          </View>
        </View>

        {/* QUICK ACTIONS */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate("PatientDashboard")}>
            <View style={[styles.actionIcon, { backgroundColor: "#E3F2FD" }]}>
              <Icon name="event" size={30} color="#1976D2" />
            </View>
            <Text style={styles.actionText}>Book Appointment</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard}>
            <View style={[styles.actionIcon, { backgroundColor: "#E8F5E9" }]}>
              <Icon name="local-pharmacy" size={30} color="#2E7D32" />
            </View>
            <Text style={styles.actionText}>Medicine</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard}>
            <View style={[styles.actionIcon, { backgroundColor: "#FFF3E0" }]}>
              <Icon name="ambulance" size={30} color="#F57C00" />
            </View>
            <Text style={styles.actionText}>Emergency</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard}>
            <View style={[styles.actionIcon, { backgroundColor: "#FCE4EC" }]}>
              <Icon name="support-agent" size={30} color="#C2185B" />
            </View>
            <Text style={styles.actionText}>Support</Text>
          </TouchableOpacity>
        </View>

        {/* SERVICES SECTION */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Specialties</Text>
          <Text style={styles.sectionSubtitle}>Comprehensive healthcare services</Text>

          <View style={styles.servicesGrid}>
            <View style={styles.serviceCard}>
              <Icon name="health-and-safety" size={40} color="#FF6B6B" />
              <Text style={styles.serviceTitle}>Cardiology</Text>
              <Text style={styles.serviceDesc}>Heart care specialists</Text>
            </View>

            <View style={styles.serviceCard}>
              <Icon name="psychology" size={40} color="#4ECDC4" />
              <Text style={styles.serviceTitle}>Neurology</Text>
              <Text style={styles.serviceDesc}>Brain & nervous system</Text>
            </View>

            <View style={styles.serviceCard}>
              <Icon name="child-care" size={40} color="#FFB347" />
              <Text style={styles.serviceTitle}>Pediatrics</Text>
              <Text style={styles.serviceDesc}>Child healthcare</Text>
            </View>

            <View style={styles.serviceCard}>
              <Icon name="medical-services" size={40} color="#A8E6CF" />
              <Text style={styles.serviceTitle}>General</Text>
              <Text style={styles.serviceDesc}>Regular checkups</Text>
            </View>
          </View>
        </View>

        <ImageCarousel />

        <HomeVideo />

        {/* TOP DOCTORS SECTION */}
        <View style={[styles.section, styles.darkSection]}>
          <Text style={styles.sectionTitle}>Our Top Doctors</Text>
          <Text style={styles.sectionSubtitle}>Meet our experienced specialists</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.doctorsScroll}>
            {doctors.map((doctor) => (
              <TouchableOpacity key={doctor.id} style={styles.doctorCard}>
                <Image source={{ uri: doctor.image }} style={styles.doctorImage} />
                <View style={styles.doctorInfo}>
                  <Text style={styles.doctorName}>{doctor.name}</Text>
                  <Text style={styles.doctorSpecialty}>{doctor.specialty}</Text>
                  <View style={styles.ratingContainer}>
                    {renderStars(doctor.rating)}
                    <Text style={styles.ratingText}>{doctor.rating}</Text>
                  </View>
                  <Text style={styles.doctorExperience}>{doctor.experience}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* APPOINTMENT CTA */}
        <View style={styles.ctaSection}>
          <Image
            source={{ uri: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" }}
            style={styles.ctaImage}
          />
          <View style={styles.ctaOverlay}>
            <Text style={styles.ctaTitle}>Need to see a doctor?</Text>
            <Text style={styles.ctaText}>Book an appointment online in minutes</Text>
            <TouchableOpacity style={styles.ctaButton}>
              <Text style={styles.ctaButtonText}>Book Now</Text>
              <Icon name="chevron-right" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* PATIENT REVIEWS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Patient Reviews</Text>
          <Text style={styles.sectionSubtitle}>What our patients say about us</Text>

          {reviews.map((review) => (
            <View key={review.id} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <View style={styles.reviewerInfo}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                      {review.name.split(' ').map(n => n[0]).join('')}
                    </Text>
                  </View>
                  <View>
                    <Text style={styles.reviewerName}>{review.name}</Text>
                    <Text style={styles.reviewDate}>{review.date}</Text>
                  </View>
                </View>
                <View style={styles.reviewRating}>
                  {renderStars(review.rating)}
                </View>
              </View>
              <Text style={styles.reviewComment}>{review.comment}</Text>
            </View>
          ))}
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <View style={styles.footerContent}>
            <View style={styles.footerSection}>
              <View style={styles.footerLogo}>
                <Icon name="local-hospital" size={30} color="#4A90E2" />
                <Text style={styles.footerLogoText}>City Hospital</Text>
              </View>
              <Text style={styles.footerText}>
                Providing quality healthcare with compassion and excellence since 1995.
              </Text>
              <View style={styles.socialLinks}>
                <TouchableOpacity style={styles.socialIcon}>
                  <Icon name="facebook" size={24} color="#fff" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialIcon}>
                  <Icon name="twitter" size={24} color="#fff" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialIcon}>
                  <Icon name="instagram" size={24} color="#fff" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialIcon}>
                  <Icon name="linkedin" size={24} color="#fff" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.footerLinks}>
              <View style={styles.footerColumn}>
                <Text style={styles.footerTitle}>Quick Links</Text>
                <TouchableOpacity><Text style={styles.footerLink}>About Us</Text></TouchableOpacity>
                <TouchableOpacity><Text style={styles.footerLink}>Our Doctors</Text></TouchableOpacity>
                <TouchableOpacity><Text style={styles.footerLink}>Services</Text></TouchableOpacity>
                <TouchableOpacity><Text style={styles.footerLink}>Contact</Text></TouchableOpacity>
              </View>

              <View style={styles.footerColumn}>
                <Text style={styles.footerTitle}>For Patients</Text>
                <TouchableOpacity><Text style={styles.footerLink}>Book Appointment</Text></TouchableOpacity>
                <TouchableOpacity><Text style={styles.footerLink}>Medical Records</Text></TouchableOpacity>
                <TouchableOpacity><Text style={styles.footerLink}>Insurance</Text></TouchableOpacity>
                <TouchableOpacity><Text style={styles.footerLink}>FAQs</Text></TouchableOpacity>
              </View>

              <View style={styles.footerColumn}>
                <Text style={styles.footerTitle}>Contact Info</Text>
                <View style={styles.contactItem}>
                  <Icon name="phone" size={16} color="#999" />
                  <Text style={styles.contactText}>+91 9876543210</Text>
                </View>
                <View style={styles.contactItem}>
                  <Icon name="email" size={16} color="#999" />
                  <Text style={styles.contactText}>info@cityhospital.com</Text>
                </View>
                <View style={styles.contactItem}>
                  <Icon name="location-on" size={16} color="#999" />
                  <Text style={styles.contactText}>Pune, Maharashtra</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.footerBottom}>
            <Text style={styles.copyright}>
              © 2024 City Hospital. All rights reserved.
            </Text>
            <View style={styles.bottomLinks}>
              <TouchableOpacity><Text style={styles.bottomLink}>Privacy Policy</Text></TouchableOpacity>
              <Text style={styles.dot}>•</Text>
              <TouchableOpacity><Text style={styles.bottomLink}>Terms of Use</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* FLOATING CHAT BUTTON */}
      <TouchableOpacity style={styles.chatButton}>
        <Icon name="chat" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  navbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  navLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginLeft: 10,
  },
  menu: {
    flexDirection: "row",
    alignItems: "center",
  },
  menuItem: {
    marginHorizontal: 12,
  },
  link: {
    color: "#555",
    fontSize: 15,
    fontWeight: "500",
  },
  loginBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#4A90E2",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 25,
    marginLeft: 15,
  },
  loginText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
    marginRight: 5,
  },
  hero: {
    height: 500,
    position: "relative",
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 10,
  },
  heroSubtitle: {
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
    marginBottom: 30,
    opacity: 0.9,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 30,
    paddingHorizontal: 15,
    width: "80%",
    height: 50,
    marginBottom: 30,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: "#333",
  },
  statsContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 50,
    paddingHorizontal: 30,
    paddingVertical: 15,
  },
  statItem: {
    alignItems: "center",
    paddingHorizontal: 25,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  statLabel: {
    fontSize: 14,
    color: "#fff",
    opacity: 0.9,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
  quickActions: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 15,
    paddingVertical: 25,
    backgroundColor: "#fff",
    marginTop: -30,
    marginHorizontal: 20,
    borderRadius: 20,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  actionCard: {
    alignItems: "center",
  },
  actionIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  actionText: {
    fontSize: 12,
    color: "#555",
    fontWeight: "500",
  },
  section: {
    padding: 25,
  },
  darkSection: {
    backgroundColor: "#f8f9fa",
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 25,
  },
  servicesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  serviceCard: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginTop: 10,
    marginBottom: 5,
  },
  serviceDesc: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
  doctorsScroll: {
    marginHorizontal: -25,
    paddingHorizontal: 25,
  },
  doctorCard: {
    width: 200,
    backgroundColor: "#fff",
    borderRadius: 15,
    marginRight: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  doctorImage: {
    width: "100%",
    height: 150,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  doctorInfo: {
    padding: 15,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  doctorSpecialty: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  ratingText: {
    marginLeft: 5,
    color: "#666",
    fontSize: 12,
  },
  doctorExperience: {
    fontSize: 12,
    color: "#4A90E2",
    fontWeight: "500",
  },
  ctaSection: {
    height: 200,
    position: "relative",
    marginHorizontal: 25,
    marginVertical: 20,
    borderRadius: 20,
    overflow: "hidden",
  },
  ctaImage: {
    width: "100%",
    height: "100%",
  },
  ctaOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(74, 144, 226, 0.9)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  ctaTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 8,
  },
  ctaText: {
    fontSize: 14,
    color: "#fff",
    marginBottom: 15,
    opacity: 0.9,
  },
  ctaButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 25,
  },
  ctaButtonText: {
    color: "#4A90E2",
    fontSize: 16,
    fontWeight: "600",
    marginRight: 5,
  },
  reviewCard: {
    backgroundColor: "#f8f9fa",
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
  },
  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  reviewerInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#4A90E2",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  avatarText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  reviewerName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  reviewDate: {
    fontSize: 12,
    color: "#999",
    marginTop: 2,
  },
  reviewRating: {
    flexDirection: "row",
  },
  reviewComment: {
    fontSize: 14,
    color: "#555",
    lineHeight: 20,
    marginLeft: 65,
  },
  footer: {
    backgroundColor: "#1a1a1a",
    paddingTop: 40,
  },
  footerContent: {
    paddingHorizontal: 25,
  },
  footerSection: {
    marginBottom: 30,
  },
  footerLogo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  footerLogoText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginLeft: 10,
  },
  footerText: {
    fontSize: 14,
    color: "#999",
    lineHeight: 22,
    marginBottom: 20,
  },
  socialLinks: {
    flexDirection: "row",
  },
  socialIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#333",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  footerLinks: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  footerColumn: {
    flex: 1,
  },
  footerTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 15,
  },
  footerLink: {
    fontSize: 14,
    color: "#999",
    marginBottom: 10,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  contactText: {
    fontSize: 14,
    color: "#999",
    marginLeft: 10,
  },
  footerBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 25,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: "#333",
  },
  copyright: {
    fontSize: 12,
    color: "#666",
  },
  bottomLinks: {
    flexDirection: "row",
    alignItems: "center",
  },
  bottomLink: {
    fontSize: 12,
    color: "#666",
  },
  dot: {
    color: "#666",
    marginHorizontal: 8,
  },
  chatButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
    backgroundColor: "#4A90E2",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
});

export default HomeScreen;