import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

const Navbar = ({ navigation }) => {

  return (
    <View style={styles.navbar}>

      <Text style={styles.logo}>
        Hospital System
      </Text>

      <TouchableOpacity
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={styles.login}>Login</Text>
      </TouchableOpacity>

    </View>
  );

};

const styles = StyleSheet.create({
  navbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    backgroundColor: "#1976D2"
  },

  logo: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold"
  },

  login: {
    color: "white",
    fontSize: 16
  }
});

export default Navbar;