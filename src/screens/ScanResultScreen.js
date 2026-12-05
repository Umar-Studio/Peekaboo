
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import ScoreCircle from "../components/ScoreCircle";
import SecurityCheckCard from "../components/SecurityCheckCard";
import { COLORS } from "../constants/theme";

// Temporary demonstration report.
// Replace this data with the FastAPI response later.
const report = {
  score: 72,
  checks: [
    {
      id: "dns",
      title: "DNS Security",
      description: "Domain configuration checks",
      passed: true,
    },
    {
      id: "exposed",
      title: "Exposed Files",
      description: "Publicly accessible sensitive paths",
      passed: false,
    },
    {
      id: "headers",
      title: "Security Headers",
      description: "HTTP protection headers",
      passed: false,
    },
    {
      id: "tls",
      title: "TLS Security",
      description: "Secure connection configuration",
      passed: true,
    },
  ],
};

function getStatus(score) {
  if (score >= 80) return "Good Security";
  if (score >= 50) return "Needs Improvement";
  return "High Risk";
}

export default function ScanResultScreen({ route, navigation }) {
  const website = route.params?.website || "example.com";

  const score = report.score;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.websiteCard}>
        <View style={styles.globeIcon}>
          <Ionicons name="globe-outline" size={24} color={COLORS.primaryLight} />
        </View>

        <View style={styles.websiteInfo}>
          <Text style={styles.website}>{website}</Text>
          <Text style={styles.subtitle}>Website security report</Text>
        </View>
      </View>

      <View style={styles.scoreSection}>
        <Text style={styles.sectionHeading}>Security Score</Text>

        <ScoreCircle score={score} />

        <Text style={styles.status}>{getStatus(score)}</Text>

        <Text style={styles.scoreDescription}>
          Your website has passed some security checks,
          but a few areas need attention.
        </Text>
      </View>

      <View style={styles.summary}>
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryNumber, { color: COLORS.success }]}>
            2
          </Text>
          <Text style={styles.summaryLabel}>Passed</Text>
        </View>

        <View style={styles.separator} />

        <View style={styles.summaryItem}>
          <Text style={[styles.summaryNumber, { color: COLORS.danger }]}>
            2
          </Text>
          <Text style={styles.summaryLabel}>Failed</Text>
        </View>

        <View style={styles.separator} />

        <View style={styles.summaryItem}>
          <Text style={styles.summaryNumber}>4</Text>
          <Text style={styles.summaryLabel}>Total Checks</Text>
        </View>
      </View>

      <Text style={styles.sectionHeading}>Security Checks</Text>

      <Text style={styles.sectionDescription}>
        Select a check to view its individual results and recommendations.
      </Text>

      {report.checks.map((check) => (
        <SecurityCheckCard
          key={check.id}
          title={check.title}
          description={check.description}
          passed={check.passed}
          onPress={() =>
            navigation.navigate("CheckDetails", {
              website,
              checkId: check.id,
            })
          }
        />
      ))}

      <Text style={styles.disclaimer}>
        Demonstration report only. This score does not represent an actual
        website security assessment.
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
  websiteCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    borderRadius: 15,
    marginBottom: 28,
  },
  globeIcon: {
    width: 45,
    height: 45,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 13,
  },
  websiteInfo: {
    flex: 1,
  },
  website: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "700",
  },
  subtitle: {
    color: COLORS.secondaryText,
    fontSize: 11,
    marginTop: 5,
  },
  scoreSection: {
    alignItems: "center",
    marginBottom: 25,
  },
  sectionHeading: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 19,
  },
  status: {
    color: COLORS.warning,
    fontSize: 17,
    fontWeight: "800",
    marginTop: 17,
  },
  scoreDescription: {
    color: COLORS.secondaryText,
    fontSize: 12,
    lineHeight: 19,
    textAlign: "center",
    marginTop: 8,
    paddingHorizontal: 12,
  },
  summary: {
    flexDirection: "row",
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 15,
    padding: 17,
    justifyContent: "space-around",
    alignItems: "center",
    marginBottom: 30,
  },
  summaryItem: {
    alignItems: "center",
  },
  summaryNumber: {
    color: COLORS.white,
    fontSize: 21,
    fontWeight: "800",
  },
  summaryLabel: {
    color: COLORS.secondaryText,
    fontSize: 10,
    marginTop: 5,
  },
  separator: {
    width: 1,
    height: 35,
    backgroundColor: COLORS.border,
  },
  sectionDescription: {
    color: COLORS.secondaryText,
    fontSize: 12,
    lineHeight: 19,
    marginTop: -9,
    marginBottom: 17,
  },
  disclaimer: {
    color: COLORS.secondaryText,
    fontSize: 10,
    lineHeight: 16,
    textAlign: "center",
    marginTop: 15,
  },
});
