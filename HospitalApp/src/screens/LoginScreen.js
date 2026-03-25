// import { useState } from "react";
// import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
// import { loginUser } from "../lib/api";

// const LoginScreen = ({ navigation }) => {

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async () => {

//     if (!email || !password) {
//       alert("Please enter email and password");
//       return;
//     }

//     try {
//       setLoading(true);

//       const res = await loginUser({ email, password });

//       const role = res.data.role;

//       if (role === "admin") {
//         navigation.replace("AdminDashboard");
//       } 
//       else if (role === "doctor") {
//         navigation.replace("DoctorDashboard");
//       } 
//       else {
//         navigation.replace("PatientDashboard");
//       }

//     } catch (err) {
//       alert("Invalid Email or Password");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (

//     <View style={styles.container}>

//       <Text style={styles.title}>Hospital Login</Text>

//       <TextInput
//         placeholder="Email Address"
//         style={styles.input}
//         keyboardType="email-address"
//         autoCapitalize="none"
//         value={email}
//         onChangeText={setEmail}
//       />

//       <TextInput
//         placeholder="Password"
//         style={styles.input}
//         secureTextEntry
//         value={password}
//         onChangeText={setPassword}
//       />

//       <TouchableOpacity style={styles.btn} onPress={handleLogin}>

//         {loading ? (
//           <ActivityIndicator color="#fff"/>
//         ) : (
//           <Text style={styles.btnText}>Login</Text>
//         )}

//       </TouchableOpacity>

//       <Text
//         style={styles.link}
//         onPress={() => navigation.navigate("Register")}
//       >
//         New Patient? Register
//       </Text>

//     </View>

//   );

// };

// const styles = StyleSheet.create({

//   container: {
//     flex: 1,
//     justifyContent: "center",
//     padding: 25,
//     backgroundColor: "#f5f7fa"
//   },

//   title: {
//     fontSize: 28,
//     textAlign: "center",
//     marginBottom: 35,
//     fontWeight: "bold",
//     color: "#2c3e50"
//   },

//   input: {
//     borderWidth: 1,
//     borderColor: "#ddd",
//     padding: 14,
//     marginBottom: 15,
//     borderRadius: 8,
//     backgroundColor: "#fff"
//   },

//   btn: {
//     backgroundColor: "#2c7be5",
//     padding: 16,
//     borderRadius: 8,
//     alignItems: "center",
//     marginTop: 10
//   },

//   btnText: {
//     color: "#fff",
//     fontSize: 17,
//     fontWeight: "600"
//   },

//   link: {
//     marginTop: 18,
//     textAlign: "center",
//     color: "#2c7be5",
//     fontWeight: "500"
//   }

// });

// export default LoginScreen;



// import { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ActivityIndicator,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
//   Alert,
// } from "react-native";
// import Icon from "react-native-vector-icons/MaterialIcons";
// import { loginUser } from "../lib/api";

// const LoginScreen = ({ navigation }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [emailError, setEmailError] = useState("");
//   const [passwordError, setPasswordError] = useState("");

//   const validateEmail = (email) => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return emailRegex.test(email);
//   };

//   const handleLogin = async () => {
//     // Reset errors
//     setEmailError("");
//     setPasswordError("");

//     // Validation
//     let isValid = true;

//     if (!email) {
//       setEmailError("Email is required");
//       isValid = false;
//     } else if (!validateEmail(email)) {
//       setEmailError("Please enter a valid email address");
//       isValid = false;
//     }

//     if (!password) {
//       setPasswordError("Password is required");
//       isValid = false;
//     }

//     if (!isValid) return;

//     try {
//       setLoading(true);

//       console.log("Attempting login with:", { email }); // Debug log

//       const res = await loginUser({ email, password });
      
//       console.log("Login response:", res); // Debug log

//       // Check different possible response structures
//       if (res?.data) {
//         // Case 1: Data is directly in res.data.user
//         if (res.data.user) {
//           const { role, name } = res.data.user;
          
//           Alert.alert(
//             "Login Successful",
//             `Welcome back, ${name || 'User'}!`,
//             [
//               {
//                 text: "OK",
//                 onPress: () => {
//                   if (role === "admin") {
//                     navigation.replace("AdminDashboard");
//                   } else if (role === "doctor") {
//                     navigation.replace("DoctorDashboard");
//                   } else {
//                     navigation.replace("PatientDashboard");
//                   }
//                 },
//               },
//             ]
//           );
//         }
//         // Case 2: Data is directly in res.data (no user wrapper)
//         else if (res.data.role) {
//           const { role, name } = res.data;
          
//           Alert.alert(
//             "Login Successful",
//             `Welcome back, ${name || 'User'}!`,
//             [
//               {
//                 text: "OK",
//                 onPress: () => {
//                   if (role === "admin") {
//                     navigation.replace("AdminDashboard");
//                   } else if (role === "doctor") {
//                     navigation.replace("DoctorDashboard");
//                   } else {
//                     navigation.replace("PatientDashboard");
//                   }
//                 },
//               },
//             ]
//           );
//         }
//         else {
//           // Unexpected response structure
//           Alert.alert(
//             "Login Successful",
//             "Welcome back!",
//             [
//               {
//                 text: "OK",
//                 onPress: () => navigation.replace("PatientDashboard"), // Default to patient
//               },
//             ]
//           );
//         }
//       } else {
//         throw new Error("Invalid response from server");
//       }

//     } catch (err) {
//       console.error("Login error details:", err); // Debug log
//       console.error("Error response:", err.response?.data); // Debug log
      
//       // Show specific error message from backend if available
//       const errorMessage = err.response?.data?.message || 
//                           err.message || 
//                           "Invalid email or password. Please try again.";
      
//       Alert.alert("Login Failed", errorMessage, [{ text: "OK" }]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === "ios" ? "padding" : "height"}
//     >
//       <ScrollView
//         contentContainerStyle={styles.scrollContainer}
//         showsVerticalScrollIndicator={false}
//       >
//         {/* Logo and Header */}
//         <View style={styles.headerContainer}>
//           <View style={styles.logoContainer}>
//             <Icon name="local-hospital" size={60} color="#4A90E2" />
//           </View>
//           <Text style={styles.title}>Welcome Back</Text>
//           <Text style={styles.subtitle}>Sign in to continue to City Hospital</Text>
//         </View>

//         {/* Login Form */}
//         <View style={styles.formContainer}>
//           {/* Email Field */}
//           <View style={styles.inputWrapper}>
//             <Text style={styles.label}>Email Address</Text>
//             <View style={[styles.inputContainer, emailError ? styles.inputError : null]}>
//               <Icon name="email" size={20} color="#999" style={styles.inputIcon} />
//               <TextInput
//                 placeholder="Enter your registered email"
//                 placeholderTextColor="#999"
//                 style={styles.input}
//                 keyboardType="email-address"
//                 autoCapitalize="none"
//                 autoComplete="email"
//                 textContentType="emailAddress"
//                 value={email}
//                 onChangeText={(text) => {
//                   setEmail(text);
//                   setEmailError("");
//                 }}
//               />
//             </View>
//             {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
//           </View>

//           {/* Password Field */}
//           <View style={styles.inputWrapper}>
//             <Text style={styles.label}>Password</Text>
//             <View style={[styles.inputContainer, passwordError ? styles.inputError : null]}>
//               <Icon name="lock" size={20} color="#999" style={styles.inputIcon} />
//               <TextInput
//                 placeholder="Enter your password"
//                 placeholderTextColor="#999"
//                 style={styles.input}
//                 secureTextEntry={!showPassword}
//                 value={password}
//                 onChangeText={(text) => {
//                   setPassword(text);
//                   setPasswordError("");
//                 }}
//               />
//               <TouchableOpacity
//                 onPress={() => setShowPassword(!showPassword)}
//                 style={styles.eyeIcon}
//               >
//                 <Icon
//                   name={showPassword ? "visibility" : "visibility-off"}
//                   size={20}
//                   color="#999"
//                 />
//               </TouchableOpacity>
//             </View>
//             {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}
//           </View>

//           {/* Forgot Password */}
//           <TouchableOpacity style={styles.forgotContainer}>
//             <Text style={styles.forgotText}>Forgot Password?</Text>
//           </TouchableOpacity>

//           {/* Login Button */}
//           <TouchableOpacity
//             style={[styles.loginButton, loading && styles.disabledButton]}
//             onPress={handleLogin}
//             disabled={loading}
//           >
//             {loading ? (
//               <ActivityIndicator color="#fff" size="small" />
//             ) : (
//               <>
//                 <Text style={styles.loginButtonText}>Sign In</Text>
//                 <Icon name="arrow-forward" size={20} color="#fff" />
//               </>
//             )}
//           </TouchableOpacity>
//         </View>

//         {/* Register Link */}
//         <View style={styles.registerContainer}>
//           <Text style={styles.registerText}>New to City Hospital? </Text>
//           <TouchableOpacity onPress={() => navigation.navigate("RegisterScreen")}>
//             <Text style={styles.registerLink}>Create an account</Text>
//           </TouchableOpacity>
//         </View>

//         {/* Test Credentials - Remove in production */}
//         <View style={styles.tipsContainer}>
//           <Icon name="info-outline" size={16} color="#4A90E2" />
//           <Text style={styles.tipsText}>
//             Use your registered email and password
//           </Text>
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#f5f7fa",
//   },
//   scrollContainer: {
//     flexGrow: 1,
//     paddingHorizontal: 25,
//     paddingTop: 40,
//     paddingBottom: 20,
//   },
//   headerContainer: {
//     alignItems: "center",
//     marginBottom: 30,
//   },
//   logoContainer: {
//     width: 100,
//     height: 100,
//     borderRadius: 50,
//     backgroundColor: "#fff",
//     justifyContent: "center",
//     alignItems: "center",
//     marginBottom: 20,
//     elevation: 8,
//     shadowColor: "#4A90E2",
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.2,
//     shadowRadius: 8,
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: "bold",
//     color: "#2c3e50",
//     marginBottom: 8,
//   },
//   subtitle: {
//     fontSize: 15,
//     color: "#7f8c8d",
//     marginBottom: 10,
//   },
//   formContainer: {
//     backgroundColor: "#fff",
//     borderRadius: 20,
//     padding: 22,
//     elevation: 5,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     marginBottom: 20,
//   },
//   inputWrapper: {
//     marginBottom: 20,
//   },
//   label: {
//     fontSize: 14,
//     color: "#555",
//     marginBottom: 6,
//     fontWeight: "500",
//     marginLeft: 4,
//   },
//   inputContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     borderWidth: 1.5,
//     borderColor: "#e8ecf0",
//     borderRadius: 12,
//     backgroundColor: "#fafbfc",
//     paddingHorizontal: 15,
//   },
//   inputError: {
//     borderColor: "#E74C3C",
//     backgroundColor: "#fff5f5",
//   },
//   inputIcon: {
//     marginRight: 12,
//   },
//   input: {
//     flex: 1,
//     paddingVertical: 15,
//     fontSize: 15,
//     color: "#333",
//   },
//   eyeIcon: {
//     padding: 8,
//   },
//   errorText: {
//     color: "#E74C3C",
//     fontSize: 12,
//     marginTop: 6,
//     marginLeft: 12,
//   },
//   forgotContainer: {
//     alignSelf: "flex-end",
//     marginBottom: 25,
//   },
//   forgotText: {
//     color: "#4A90E2",
//     fontSize: 14,
//     fontWeight: "600",
//   },
//   loginButton: {
//     backgroundColor: "#4A90E2",
//     borderRadius: 12,
//     paddingVertical: 16,
//     flexDirection: "row",
//     justifyContent: "center",
//     alignItems: "center",
//     elevation: 3,
//     shadowColor: "#4A90E2",
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 6,
//   },
//   disabledButton: {
//     opacity: 0.7,
//     elevation: 0,
//     shadowOpacity: 0,
//   },
//   loginButtonText: {
//     color: "#fff",
//     fontSize: 18,
//     fontWeight: "600",
//     marginRight: 8,
//   },
//   registerContainer: {
//     flexDirection: "row",
//     justifyContent: "center",
//     alignItems: "center",
//     marginTop: 15,
//     marginBottom: 20,
//   },
//   registerText: {
//     fontSize: 15,
//     color: "#7f8c8d",
//   },
//   registerLink: {
//     fontSize: 15,
//     color: "#4A90E2",
//     fontWeight: "700",
//   },
//   tipsContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     backgroundColor: "#f0f7ff",
//     paddingVertical: 12,
//     paddingHorizontal: 15,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: "#d4e4ff",
//     marginTop: 10,
//   },
//   tipsText: {
//     fontSize: 13,
//     color: "#2c3e50",
//     marginLeft: 8,
//     flex: 1,
//   },
// });

// export default LoginScreen;



import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { loginUser } from "../lib/api";
// import AsyncStorage from "@react-native-async-storage/async-storage"; // Commented out for now

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleLogin = async () => {
    // Reset errors
    setEmailError("");
    setPasswordError("");

    // Validation
    let isValid = true;

    if (!email) {
      setEmailError("Email is required");
      isValid = false;
    } else if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address");
      isValid = false;
    }

    if (!password) {
      setPasswordError("Password is required");
      isValid = false;
    }

    if (!isValid) return;

    try {
      setLoading(true);

      console.log("Attempting login with:", { email });

      const res = await loginUser({ email, password });
      
      console.log("Login response:", res);

      // Check response structure
      if (res?.data) {
        let role, name, userId;
        
        // Handle different response formats
        if (res.data.user) {
          // Format: { user: { id, role, name } }
          role = res.data.user.role;
          name = res.data.user.name;
          userId = res.data.user.id;
        } else if (res.data.role) {
          // Format: { id, role, name }
          role = res.data.role;
          name = res.data.name;
          userId = res.data.id;
        } else if (res.data.data && res.data.data.role) {
          // Format: { data: { id, role, name } }
          role = res.data.data.role;
          name = res.data.data.name;
          userId = res.data.data.id;
        } else {
          console.log("Unexpected response format:", res.data);
          Alert.alert("Error", "Unexpected server response");
          setLoading(false);
          return;
        }
        
        console.log("Login successful - Role:", role, "Name:", name, "ID:", userId);
        
        // Skip AsyncStorage for now - just navigate
        Alert.alert(
          "Login Successful",
          `Welcome back, ${name || 'User'}!`,
          [
            {
              text: "OK",
              onPress: () => {
                if (role === "admin") {
                  navigation.replace("AdminDashboard", { userId });
                } else if (role === "doctor") {
                  navigation.replace("DoctorDashboard", { userId });
                } else {
                  navigation.replace("PatientDashboard", { userId });
                }
              },
            },
          ]
        );
      } else {
        throw new Error("Invalid response from server");
      }

    } catch (err) {
      console.error("Login error details:", err);
      console.error("Error response:", err.response?.data);
      
      const errorMessage = err.response?.data?.message || 
                          err.message || 
                          "Invalid email or password. Please try again.";
      
      Alert.alert("Login Failed", errorMessage, [{ text: "OK" }]);
    } finally {
      setLoading(false);
    }
  };

  // ... rest of your component (return statement and styles remain the same)
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Logo and Header */}
        <View style={styles.headerContainer}>
          <View style={styles.logoContainer}>
            <Icon name="local-hospital" size={60} color="#4A90E2" />
          </View>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to continue to City Hospital</Text>
        </View>

        {/* Login Form */}
        <View style={styles.formContainer}>
          {/* Email Field */}
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Email Address</Text>
            <View style={[styles.inputContainer, emailError ? styles.inputError : null]}>
              <Icon name="email" size={20} color="#999" style={styles.inputIcon} />
              <TextInput
                placeholder="Enter your registered email"
                placeholderTextColor="#999"
                style={styles.input}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                textContentType="emailAddress"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  setEmailError("");
                }}
              />
            </View>
            {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
          </View>

          {/* Password Field */}
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Password</Text>
            <View style={[styles.inputContainer, passwordError ? styles.inputError : null]}>
              <Icon name="lock" size={20} color="#999" style={styles.inputIcon} />
              <TextInput
                placeholder="Enter your password"
                placeholderTextColor="#999"
                style={styles.input}
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  setPasswordError("");
                }}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}
              >
                <Icon
                  name={showPassword ? "visibility" : "visibility-off"}
                  size={20}
                  color="#999"
                />
              </TouchableOpacity>
            </View>
            {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}
          </View>

          {/* Forgot Password */}
          <TouchableOpacity style={styles.forgotContainer}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity
            style={[styles.loginButton, loading && styles.disabledButton]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <>
                <Text style={styles.loginButtonText}>Sign In</Text>
                <Icon name="arrow-forward" size={20} color="#fff" />
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* Register Link */}
        <View style={styles.registerContainer}>
          <Text style={styles.registerText}>New to City Hospital? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("RegisterScreen")}>
            <Text style={styles.registerLink}>Create an account</Text>
          </TouchableOpacity>
        </View>

        {/* Test Credentials - Remove in production */}
        <View style={styles.tipsContainer}>
          <Icon name="info-outline" size={16} color="#4A90E2" />
          <Text style={styles.tipsText}>
            Use your registered email and password
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 40,
    paddingBottom: 20,
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    elevation: 8,
    shadowColor: "#4A90E2",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: "#7f8c8d",
    marginBottom: 10,
  },
  formContainer: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 22,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    marginBottom: 20,
  },
  inputWrapper: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: "#555",
    marginBottom: 6,
    fontWeight: "500",
    marginLeft: 4,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#e8ecf0",
    borderRadius: 12,
    backgroundColor: "#fafbfc",
    paddingHorizontal: 15,
  },
  inputError: {
    borderColor: "#E74C3C",
    backgroundColor: "#fff5f5",
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 15,
    color: "#333",
  },
  eyeIcon: {
    padding: 8,
  },
  errorText: {
    color: "#E74C3C",
    fontSize: 12,
    marginTop: 6,
    marginLeft: 12,
  },
  forgotContainer: {
    alignSelf: "flex-end",
    marginBottom: 25,
  },
  forgotText: {
    color: "#4A90E2",
    fontSize: 14,
    fontWeight: "600",
  },
  loginButton: {
    backgroundColor: "#4A90E2",
    borderRadius: 12,
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#4A90E2",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  disabledButton: {
    opacity: 0.7,
    elevation: 0,
    shadowOpacity: 0,
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginRight: 8,
  },
  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
    marginBottom: 20,
  },
  registerText: {
    fontSize: 15,
    color: "#7f8c8d",
  },
  registerLink: {
    fontSize: 15,
    color: "#4A90E2",
    fontWeight: "700",
  },
  tipsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f0f7ff",
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#d4e4ff",
    marginTop: 10,
  },
  tipsText: {
    fontSize: 13,
    color: "#2c3e50",
    marginLeft: 8,
    flex: 1,
  },
});

export default LoginScreen;