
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
import { registerUser } from "../../src/redux/features/authSlice";

export default function RegisterScreen() {
  const dispatch = useDispatch<AppDispatch>();

  const { isLoading, error } = useSelector(
    (state: RootState) => state.auth
  );

  const [firstName, setFirstName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState("");

  const handleRegister = async () => {
    setLocalError("");

    if (
      !firstName.trim() ||
      !surname.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !deliveryAddress.trim() ||
      !password ||
      !confirmPassword
    ) {
      setLocalError("Please complete all fields.");
      return;
    }

    const saPhoneRegex = /^(0[6-8][0-9]{8}|\+27[6-8][0-9]{8})$/;

    if (!saPhoneRegex.test(phone.trim())) {
      setLocalError("Enter a valid South African mobile number.");
      return;
    }

    if (password.length < 6) {
      setLocalError("Your password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setLocalError("Your passwords do not match.");
      return;
    }

    try {
      await dispatch(
        registerUser({
          firstName: firstName.trim(),
          surname: surname.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          deliveryAddress: deliveryAddress.trim(),
          password,
          confirmPassword,
        })
      ).unwrap();

      router.replace("/(tabs)");
    } catch {
      // The Redux error state displays the backend error.
    }
  };

  const renderInput = (
    label: string,
    value: string,
    onChangeText: (value: string) => void,
    placeholder: string,
    options: {
      keyboardType?: "default" | "email-address" | "phone-pad";
      autoCapitalize?: "none" | "sentences" | "words";
      multiline?: boolean;
    } = {}
  ) => (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          options.multiline && styles.multilineInput,
        ]}
        placeholder={placeholder}
        placeholderTextColor="#9AA39D"
        value={value}
        onChangeText={onChangeText}
        keyboardType={options.keyboardType || "default"}
        autoCapitalize={options.autoCapitalize || "sentences"}
        autoCorrect={false}
        multiline={options.multiline}
        textAlignVertical={options.multiline ? "top" : "center"}
      />
    </View>
  );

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
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={21} color="#164B3B" />
          <Text style={styles.backText}>Back to login</Text>
        </Pressable>

        <View style={styles.brand}>
          <View style={styles.logo}>
            <Ionicons name="restaurant" size={29} color="#D6F26B" />
          </View>
          <Text style={styles.brandName}>GRILLA & CO.</Text>
          <Text style={styles.tagline}>GOOD FOOD. GREAT COMPANY.</Text>
        </View>

        <View style={styles.heading}>
          <Text style={styles.title}>Join the table.</Text>
          <Text style={styles.subtitle}>
            Create your account and get ready for something delicious.
          </Text>
        </View>

        <View style={styles.form}>
          {renderInput(
            "First name",
            firstName,
            setFirstName,
            "Enter your first name"
          )}

          {renderInput(
            "Surname",
            surname,
            setSurname,
            "Enter your surname"
          )}

          {renderInput(
            "Email address",
            email,
            setEmail,
            "you@example.com",
            {
              keyboardType: "email-address",
              autoCapitalize: "none",
            }
          )}

          {renderInput(
            "Phone number",
            phone,
            setPhone,
            "e.g. 0712345678 or +27712345678",
            { keyboardType: "phone-pad" }
          )}

          {renderInput(
            "Delivery address",
            deliveryAddress,
            setDeliveryAddress,
            "Enter your delivery address",
            { multiline: true }
          )}

          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Create a password"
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

          <Text style={styles.label}>Confirm password</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Enter your password again"
              placeholderTextColor="#9AA39D"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />
            <Ionicons
              name="shield-checkmark-outline"
              size={20}
              color="#65736C"
            />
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
            onPress={handleRegister}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#164B3B" />
            ) : (
              <>
                <Text style={styles.primaryButtonText}>
                  Create Account
                </Text>
                <Ionicons name="arrow-forward" size={20} color="#164B3B" />
              </>
            )}
          </Pressable>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <Pressable onPress={() => router.replace("/(auth)/login")}>
              <Text style={styles.link}>Sign in</Text>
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
    paddingTop: 45,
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
    marginTop: 30,
  },
  logo: {
    width: 58,
    height: 58,
    borderRadius: 19,
    backgroundColor: "#164B3B",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  brandName: {
    fontSize: 20,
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
    marginTop: 35,
    marginBottom: 20,
  },
  title: {
    fontSize: 31,
    fontWeight: "800",
    color: "#182C25",
  },
  subtitle: {
    color: "#65736C",
    fontSize: 14,
    marginTop: 8,
    lineHeight: 21,
  },
  form: {
    width: "100%",
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#182C25",
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    minHeight: 53,
    borderWidth: 1,
    borderColor: "#E0E5DF",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 15,
    color: "#182C25",
    fontSize: 14,
  },
  multilineInput: {
    minHeight: 82,
    paddingTop: 14,
  },
  passwordContainer: {
    minHeight: 53,
    borderWidth: 1,
    borderColor: "#E0E5DF",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  passwordInput: {
    flex: 1,
    color: "#182C25",
    fontSize: 14,
    paddingVertical: 13,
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
    marginTop: 25,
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
    marginTop: 25,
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
    marginTop: 40,
  },
});
