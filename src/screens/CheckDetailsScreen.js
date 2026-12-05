
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { COLORS } from "../constants/theme";

const checkData = {
  dns: {
    title: "DNS Security",
    description: "Domain configuration and email security checks.",
    tests: [
      {
        name: "DNS Resolution",
        passed: true,
        detail: "The domain successfully resolves to an IP address.",
        fix: "No action required.",
      },
      {
        name: "Email Protection",
        passed: false,
        detail: "Email spoofing protection could not be verified.",
        fix: "Review your SPF and DMARC DNS records.",
      },
    ],
  },

  exposed: {
    title: "Exposed Files",
    description: "Checks for publicly accessible sensitive files.",
    tests: [
      {
        name: "Environment File",
        passed: false,
        detail: "The sample report indicates a sensitive file may be accessible.",
        fix: "Ensure environment files are not publicly served.",
      },
      {
        name: "Git Configuration",
        passed: true,
        detail: "The Git configuration path was not found to be accessible.",
        fix: "No action required.",
      },
    ],
  },

  headers: {
    title: "Security Headers",
    description: "Checks HTTP response security headers.",
    tests: [
      {
        name: "Content Security Policy",
        passed: false,
        detail: "The Content-Security-Policy header is missing.",
        fix: "Configure an appropriate Content-Security-Policy header.",
      },
      {
        name: "X-Content-Type-Options",
        passed: true,
        detail: "The expected header is present.",
        fix: "No action required.",
      },
      {
        name: "Strict Transport Security",
        passed: false,
        detail: "The Strict-Transport-Security header is missing.",
        fix: "Configure HSTS after verifying HTTPS is correctly deployed.",
      },
    ],
  },

  tls: {
    title: "TLS Security",
    description: "Checks secure connection configuration.",
    tests: [
      {
        name: "TLS Connection",
        passed: true,
        detail: "A secure TLS connection was established.",
        fix: "No action required.",
      },
      {
        name: "Certificate",
        passed: true,
        detail: "The sample report indicates the certificate is valid.",
        fix: "Continue monitoring certificate expiration.",
      },
    ],
  },
};

export default function CheckDetailsScreen({ route }) {
  const checkId = route.params?.checkId || "dns";
  const check = checkData[checkId] || checkData.dns;

  const passedCount = check.tests.filter(
    (test) => test.passed
  ).length;

  const failedCount = check.tests.length - passedCount;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.headerCard}>
        <View style={styles.headerIcon}>
          <Ionicons
            name="shield-checkmark-outline"
            size={30}
            color={COLORS.primaryLight}
          />
        </View>

        <Text style={styles.heading}>{check.title}</Text>

        <Text style={styles.description}>
          {check.description}
        </Text>
      </View>

      <View style={styles.summaryCard}>
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryNumber, { color: COLORS.success }]}>
            {passedCount}
          </Text>
          <Text style={styles.summaryLabel}>Passed</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.summaryItem}>
          <Text style={[styles.summaryNumber, { color: COLORS.danger }]}>
            {failedCount}
          </Text>
          <Text style={styles.summaryLabel}>Failed</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Individual Test Results</Text>

      {check.tests.map((test, index) => {
        const color = test.passed
          ? COLORS.success
          : COLORS.danger;

        return (
          <View key={index} style={styles.testCard}>
            <View style={styles.testHeader}>
              <View style={styles.testNameContainer}>
                <Ionicons
                  name={
                    test.passed
                      ? "checkmark-circle"
                      : "alert-circle"
                  }
                  color={color}
                  size={22}
                />

                <Text style={styles.testName}>{test.name}</Text>
              </View>

              <Text style={[styles.status, { color }]}>
                {test.passed ? "PASS" : "FAIL"}
              </Text>
            </View>

            <Text style={styles.detail}>{test.detail}</Text>

            <View style={styles.fixContainer}>
              <Text style={styles.fixHeading}>
                {test.passed ? "Recommendation" : "Suggested Fix"}
              </Text>

              <Text style={styles.fixText}>{test.fix}</Text>
            </View>
          </View>
        );
      })}

      <Text style={styles.disclaimer}>
        Sample test details for the static prototype. Actual test results
        and recommendations will come from the FastAPI backend.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 22,
    paddingBottom: 40,
  },
  headerCard: {
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 25,
    borderRadius: 17,
    marginBottom: 20,
  },
  headerIcon: {
    width: 62,
    height: 62,
    borderRadius: 18,
    backgroundColor: COLORS.surfaceLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  heading: {
    color: COLORS.white,
    fontSize: 21,
    fontWeight: "800",
  },
  description: {
    color: COLORS.secondaryText,
    fontSize: 12,
    textAlign: "center",
    lineHeight: 19,
    marginTop: 8,
  },
  summaryCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 15,
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    padding: 18,
    marginBottom: 28,
  },
  summaryItem: {
    alignItems: "center",
    flex: 1,
  },
  summaryNumber: {
    fontSize: 24,
    fontWeight: "800",
  },
  summaryLabel: {
    color: COLORS.secondaryText,
    fontSize: 11,
    marginTop: 5,
  },
  divider: {
    height: 38,
    width: 1,
    backgroundColor: COLORS.border,
  },
  sectionTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 16,
  },
  testCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    borderRadius: 14,
    marginBottom: 13,
  },
  testHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  testNameContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 9,
  },
  testName: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "700",
    flexShrink: 1,
  },
  status: {
    fontSize: 10,
    fontWeight: "800",
  },
  detail: {
    color: COLORS.secondaryText,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 14,
  },
  fixContainer: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 10,
    padding: 12,
    marginTop: 14,
  },
  fixHeading: {
    color: COLORS.primaryLight,
    fontSize: 11,
    fontWeight: "800",
    marginBottom: 6,
  },
  fixText: {
    color: COLORS.text,
    fontSize: 12,
    lineHeight: 19,
  },
  disclaimer: {
    color: COLORS.secondaryText,
    fontSize: 10,
    lineHeight: 16,
    textAlign: "center",
    marginTop: 12,
  },
});
