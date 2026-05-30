import { Link } from "expo-router";
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";

export default function SignUp() {
  return (
    <View style={styles.container}>
      {/* Image */}
      <Image
        source={require("@/assets/images/chika-removebg-preview.png")}
        style={styles.logo}
      ></Image>

      {/* Heading */}
      <Text style={styles.heading}>Sign Up For Free</Text>
      <Text style={styles.subtitle}>Sign Up in 1 minute for free!</Text>

      {/* Email Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          placeholderTextColor="#a5adcb"
        />
      </View>

      {/* Password Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Set Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          placeholderTextColor="#a5adcb"
          secureTextEntry={true}
        />
      </View>

      {/* Password Confirmation */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Confirm Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          placeholderTextColor="#a5adcb"
          secureTextEntry={true}
        />
      </View>

      {/* Sign in Button */}
      <TouchableOpacity style={styles.signUpButton}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      {/* Footer Section */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account?</Text>
        <Link href="/signin">
          <Text style={styles.footerLink}>Sign In</Text>
        </Link>
      </View>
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
  logo: {
    width: 120,
    height: 120,
    alignSelf: "center",
    marginBottom: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
    color: "#cad3f5",
  },
  subtitle: {
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 36,
    color: "#cad3f5",
  },
  inputContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#cad3f5",
    marginBottom: 5,
    marginLeft: 5,
  },
  input: {
    borderWidth: 2,
    borderColor: "#939ab7",
    borderRadius: 8,
    padding: 10,
    color: "#cad3f5",
  },
  signUpButton: {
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
  footer: {
    flexDirection: "row",
    gap: 4,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 2,
  },
  footerText: { color: "#cad3f5" },
  footerLink: { color: "#ed8796" },
});
