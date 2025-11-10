import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import Logo from "../assets/logo.png";


export default function SplashScreen() {
    console.log("SplashScreen rendered");
  return (
    <View style={styles.container}>
    <Image source={Logo}style={styles.logo} />
    <Text style={styles.text}>Welcome to PhoneCare</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    gap:10,
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
  },
  logo: {
    width: 150,
    height: 150,
  },
});
