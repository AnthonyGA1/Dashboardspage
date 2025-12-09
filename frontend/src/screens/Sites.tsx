import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function SitesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sitios</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    alignItems: "center",
    justifyContent: "center"
  },
  title: { fontSize: 22, fontWeight: "700", color: "white" }
});