import { Link } from "expo-router";
import { View, Text, StyleSheet } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to my first React Native Project</Text>
      <Link href="/signin" style={styles.link}>
        <Text style={styles.linkText}>Go to Project</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1e2030",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#cad3f5",
    textAlign: "center",
  },
  link: {
    padding: 15,
    backgroundColor: "#c6a0f6",
    borderRadius: 8,
  },
  linkText: {
    color: "#1e2030",
    fontSize: 14,
    fontWeight: "bold",
  },
});
