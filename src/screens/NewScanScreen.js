
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import CustomButton from "../components/CustomButton";
import { COLORS } from "../constants/theme";

export default function NewScanScreen({ navigation }) {
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);

  
const handleScan = () => {
  if (!website.trim()) {
    Alert.alert("Website required", "Please enter a website address.");
    return;
  }

  const cleanedWebsite = website.trim();

  const normalizedWebsite = /^https?:\/\//i.test(cleanedWebsite)
    ? cleanedWebsite
    : `https://${cleanedWebsite}`;

  let parsedUrl;

  try {
    parsedUrl = new URL(normalizedWebsite);
  } catch {
    Alert.alert("Invalid website", "Please enter a valid website address.");
    return;
  }

  const hostname = parsedUrl.hostname;

  if (
    !hostname.includes(".") ||
    hostname.startsWith(".") ||
    hostname.endsWith(".") ||
    /\s/.test(hostname) ||
    parsedUrl.username ||
    parsedUrl.password
  ) {
    Alert.alert("Invalid website", "Please enter a valid public website address.");
    return;
  }

  setLoading(true);

  // Temporary simulation of scanning.
  setTimeout(() => {
    setLoading(false);

    navigation.navigate("ScanResult", {
      website: hostname,
    });
  }, 1500);
};


  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.iconContainer}>
          <Ionicons name="search-outline" size={35} color={COLORS.primaryLight} />
        </View>

        <Text style={styles.heading}>New Website Scan</Text>

        <Text style={styles.description}>
          Enter your website address to discover potential security issues.
        </Text>

        <View style={styles.inputCard}>
          <Text style={styles.label}>Website URL</Text>

          <TextInput
            style={styles.input}
            placeholder="https://example.com"
            placeholderTextColor={COLORS.secondaryText}
            value={website}
            onChangeText={setWebsite}
            keyboardType="url"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Text style={styles.helper}>
            Example: yourwebsite.com
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Ionicons
            name="information-circle-outline"
            size={22}
            color={COLORS.primaryLight}
          />

          <Text style={styles.infoText}>
            Only scan websites that you own or have permission to test.
          </Text>
        </View>

        <CustomButton
          title="Scan Website"
          onPress={handleScan}
          loading={loading}
          disabled={loading}
        />

        <Text style={styles.note}>
          Your scan will check publicly available security information.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flexGrow: 1,
    padding: 23,
    paddingTop: 65,
  },
  iconContainer: {
    width: 68,
    height: 68,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 25,
  },
  heading: {
    color: COLORS.white,
    fontSize: 25,
    fontWeight: "800",
  },
  description: {
    color: COLORS.secondaryText,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 10,
    marginBottom: 34,
  },
  inputCard: {
    backgroundColor: COLORS.surface,
    padding: 17,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  label: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 12,
  },
  input: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 11,
    padding: 15,
    color: COLORS.white,
    fontSize: 14,
  },
  helper: {
    color: COLORS.secondaryText,
    fontSize: 11,
    marginTop: 10,
  },
  infoCard: {
    backgroundColor: COLORS.surfaceLight,
    padding: 15,
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    marginTop: 22,
    gap: 11,
  },
  infoText: {
    flex: 1,
    color: COLORS.text,
    fontSize: 12,
    lineHeight: 19,
  },
  note: {
    color: COLORS.secondaryText,
    textAlign: "center",
    fontSize: 11,
    marginTop: 18,
  },
});
