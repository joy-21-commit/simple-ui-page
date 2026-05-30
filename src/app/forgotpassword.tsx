import { Link } from "expo-router";
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";

export default function ForgotPassword() {
  return (
    <View style={styles.container}>
      {/* Heading */}
      <Text style={styles.heading}>Forgot Password</Text>
      <Text style={styles.subtitle}>
        Select which method you'd like to reset.
      </Text>

      {/* Method Container */}
      <View style={styles.methodMainContainer}>
        <View style={{ width: "100%" }}>
          <TouchableOpacity style={styles.methodSubContainer}>
            <Text style={styles.methodHeading}>Email Address</Text>
            <Text style={styles.methodSubtitle}>
              Send via email address securely.
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ width: "100%" }}>
          <TouchableOpacity style={styles.methodSubContainer}>
            <Text style={styles.methodHeading}>2 Factor Authentication</Text>
            <Text style={styles.methodSubtitle}>Send via 2FA securely.</Text>
          </TouchableOpacity>
        </View>

        <View style={{ width: "100%" }}>
          <TouchableOpacity style={styles.methodSubContainer}>
            <Text style={styles.methodHeading}>Google Authentication</Text>
            <Text style={styles.methodSubtitle}>
              Send via authenticator securely.
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Sign in Button */}
      <TouchableOpacity style={styles.resetButton}>
        <Text style={styles.buttonText}>Reset Password</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#1e2030",
    justifyContent: "center",
  },
  heading: {
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "left",
    marginBottom: 12,
    color: "#cad3f5",
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "left",
    marginBottom: 36,
    color: "#cad3f5",
  },
  methodMainContainer: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 14,
    marginBottom: 16,
  },
  methodSubContainer: {
    padding: 16,
    borderWidth: 2,
    borderRadius: 18,
    borderColor: "#c6a0f6",
    width: "100%",
  },
  methodHeading: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#cad3f5",
  },
  methodSubtitle: {
    fontSize: 12,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#cad3f5",
  },
  resetButton: {
    padding: 12,
    backgroundColor: "#c6a0f6",
    borderRadius: 8,
    marginBottom: 15,
  },
  buttonText: {
    textAlign: "center",
    fontWeight: "600",
    color: "#1e2030",
  },
});
