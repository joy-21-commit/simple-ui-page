import { Link } from "expo-router";
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";

export default function SignIn() {
  return (
    <View style={styles.container}>
      {/* Logo */}
      <Image
        source={require("@/assets/images/chika-removebg-preview.png")}
        style={styles.logo}
      ></Image>

      {/* Heading */}
      <Text style={styles.heading}>Welcome Back</Text>
      <Text style={styles.subtitle}>We're excited to see you again!</Text>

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
        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          placeholderTextColor="#a5adcb"
          secureTextEntry={true}
        />
      </View>

      {/* Sign in Button */}
      <TouchableOpacity style={styles.signInButton}>
        <Text style={styles.buttonText}>Sign In</Text>
      </TouchableOpacity>

      {/* Social Login Icons */}
      <View style={styles.socialContainer}>
        <TouchableOpacity style={styles.socialButton}>
          <Text style={styles.socialText}>f</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialButton}>
          <Text style={styles.socialText}>G</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialButton}>
          <Text style={styles.socialText}>G</Text>
        </TouchableOpacity>
      </View>

      {/* Footer Section */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Don't have an account?</Text>
        <Link href="/signup">
          <Text style={styles.footerLink}>Sign Up</Text>
        </Link>
      </View>
      <Link href="/forgotpassword">
        <Text style={styles.forgotPassword}>Forgot your password?</Text>
      </Link>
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
  signInButton: {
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
  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 15,
    marginBottom: 20,
  },
  socialButton: {
    width: 50,
    height: 50,
    borderWidth: 2,
    borderRadius: 12,
    borderColor: "#939ab7",
    justifyContent: "center",
    alignItems: "center",
  },
  socialText: {
    fontSize: 24,
    color: "#cad3f5",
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
  forgotPassword: { textAlign: "center", color: "#ed8796" },
});
