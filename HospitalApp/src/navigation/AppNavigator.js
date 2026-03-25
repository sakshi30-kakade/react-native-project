import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import LoginScreen from "../screens/LoginScreen";

import AdminDashboard from "../screens/AdminDashboard";
import DoctorDashboard from "../screens/DoctorDashboard";
import PatientDashboard from "../screens/PatientDashboard";
import RegisterScreen from "../screens/RegisterScreen";
import BookAppointmentScreen from "../screens/BookAppointmentScreen";
import AboutUsPage from "../screens/AboutUsPage";
import ContactUsPage from "../screens/ContactUsPage";






const Stack = createNativeStackNavigator();

const AppNavigator = () => {

  return (

    <NavigationContainer>

      <Stack.Navigator>

        <Stack.Screen name="Home" component={HomeScreen} />

        <Stack.Screen name="Login" component={LoginScreen} />

        <Stack.Screen name="AdminDashboard" component={AdminDashboard} />

         <Stack.Screen name="About" component={AboutUsPage} />
          <Stack.Screen name="Contact" component={ContactUsPage} />


       
<Stack.Screen 
  name="DoctorDashboard" 
  component={DoctorDashboard}
  initialParams={{ userId: null }}
/>

        <Stack.Screen name="PatientDashboard" component={PatientDashboard} />

        <Stack.Screen name="RegisterScreen" component={RegisterScreen} />

        <Stack.Screen name="BookAppointmentScreen" component={BookAppointmentScreen} />

        




      </Stack.Navigator>

    </NavigationContainer>

  );

};

export default AppNavigator;