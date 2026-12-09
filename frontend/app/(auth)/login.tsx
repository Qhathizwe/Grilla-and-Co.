
import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../src/redux/store";
import { loginUser } from "../../src/redux/features/authSlice";

export default function LoginScreen() {
  const dispatch = useDispatch<AppDispatch>();

  const { isLoading, error } = useSelector(
    (state: RootState) => state.auth
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState("");

  const handleLogin = async () => {
    setLocalError("");

    if (!email.trim() || !password) {
      setLocalError("Please enter your email and password.");
      return;
    }

    try {
      await dispatch(
        loginUser({
          email: email.trim().toLowerCase(),
          password,
        })
      ).unwrap();

      router.replace("/(tabs)");
    } catch {
      // The Redux error state displays the backend error.
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          style={styles.backButton}
          onPress={() => router.replace("/(tabs)")}
        >
          <Ionicons name="arrow-back" size={21} color="#164B3B" />
          <Text style={styles.backText}>Continue browsing</Text>
        </Pressable>

        <View style={styles.brand}>
          <View style={styles.logo}>
            <Ionicons name="restaurant" size={29} color="#D6F26B" />
          </View>
          <Text style={styles.brandName}>GRILLA & CO.</Text>
          <Text style={styles.tagline}>GOOD FOOD. GREAT COMPANY.</Text>
        </View>

        <View style={styles.heading}>
          <Text style={styles.title}>Welcome back.</Text>
          <Text style={styles.subtitle}>
            Sign in to continue enjoying great food.
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Email address</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="mail-outline" size={20} color="#65736C" />
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              placeholderTextColor="#9AA39D"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <Text style={styles.label}>Password</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={20} color="#65736C" />
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#9AA39D"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />
            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={21}
                color="#65736C"
              />
            </Pressable>
          </View>

          {(localError || error) && (
            <View style={styles.errorBox}>
              <Ionicons
                name="alert-circle-outline"
                size={18}
                color="#B42318"
              />
              <Text style={styles.errorText}>
                {localError || error}
              </Text>
            </View>
          )}

          <Pressable
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.buttonPressed,
              isLoading && styles.buttonDisabled,
            ]}
            onPress={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#164B3B" />
            ) : (
              <>
                <Text style={styles.primaryButtonText}>Sign In</Text>
                <Ionicons name="arrow-forward" size={20} color="#164B3B" />
              </>
            )}
          </Pressable>

          <View style={styles.footer}>
            <Text style={styles.footerText}>New to Grilla & Co.? </Text>
            <Pressable onPress={() => router.push("/(auth)/register")}>
              <Text style={styles.link}>Create an account</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.bottomText}>
          GOOD FOOD. GREAT MOOD.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F6F2",
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 55,
    paddingBottom: 35,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    alignSelf: "flex-start",
  },
  backText: {
    color: "#164B3B",
    fontSize: 14,
    fontWeight: "600",
  },
  brand: {
    alignItems: "center",
    marginTop: 38,
  },
  logo: {
    width: 62,
    height: 62,
    borderRadius: 20,
    backgroundColor: "#164B3B",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },
  brandName: {
    fontSize: 21,
    fontWeight: "900",
    letterSpacing: 2,
    color: "#164B3B",
  },
  tagline: {
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 2,
    color: "#65736C",
    marginTop: 6,
  },
  heading: {
    marginTop: 48,
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#182C25",
  },
  subtitle: {
    color: "#65736C",
    fontSize: 15,
    marginTop: 9,
    lineHeight: 22,
  },
  form: {
    width: "100%",
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#182C25",
    marginBottom: 9,
    marginTop: 18,
  },
  inputContainer: {
    height: 56,
    borderWidth: 1,
    borderColor: "#E0E5DF",
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    gap: 11,
  },
  input: {
    flex: 1,
    color: "#182C25",
    fontSize: 14,
    paddingVertical: 10,
  },
  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FDECEC",
    padding: 12,
    borderRadius: 10,
    marginTop: 18,
    gap: 8,
  },
  errorText: {
    color: "#B42318",
    fontSize: 13,
    flex: 1,
  },
  primaryButton: {
    height: 57,
    backgroundColor: "#D6F26B",
    borderRadius: 14,
    marginTop: 28,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  primaryButtonText: {
    color: "#164B3B",
    fontSize: 16,
    fontWeight: "800",
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonDisabled: {
    opacity: 0.65,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 28,
    flexWrap: "wrap",
  },
  footerText: {
    color: "#65736C",
    fontSize: 14,
  },
  link: {
    color: "#164B3B",
    fontSize: 14,
    fontWeight: "800",
  },
  bottomText: {
    textAlign: "center",
    color: "#9AA39D",
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: "700",
    marginTop: 55,
  },
});
