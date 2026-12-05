
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import CustomButton from "../components/CustomButton";
import { COLORS } from "../constants/theme";

const scans = [
  {
    website: "example.com",
    score: 92,
    date: "Today",
    status: "Secure",
  },
  {
    website: "mybusiness.com",
    score: 65,
    date: "Yesterday",
    status: "Needs attention",
  },
  {
    website: "portfolio.dev",
    score: 38,
    date: "2 days ago",
    status: "At risk",
  },
];

function getScoreColor(score) {
  if (score >= 80) return COLORS.success;
  if (score >= 50) return COLORS.warning;
  return COLORS.danger;
}

export default function HomeScreen({ navigation }) {
  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: () => navigation.replace("Login"),
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome back,</Text>
          <Text style={styles.username}>Website Owner</Text>
        </View>

        <TouchableOpacity style={styles.logout} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={23} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.banner}>
        <View style={styles.bannerIcon}>
          <Ionicons name="shield-checkmark" size={30} color={COLORS.primaryLight} />
        </View>

        <Text style={styles.bannerTitle}>Stay one step ahead.</Text>
        <Text style={styles.bannerDescription}>
          Check your website's security and discover what needs attention.
        </Text>

        <CustomButton
          title="Start New Scan"
          onPress={() => navigation.navigate("NewScan")}
        />
      </View>

      <Text style={styles.sectionTitle}>Overview</Text>

      <View style={styles.overviewCard}>
        <View style={styles.overviewIcon}>
          <Ionicons name="globe-outline" size={23} color={COLORS.primaryLight} />
        </View>

        <View style={styles.overviewText}>
          <Text style={styles.overviewNumber}>03</Text>
          <Text style={styles.overviewLabel}>Total scans</Text>
        </View>

        <View style={styles.overviewDivider} />

        <View style={styles.overviewText}>
          <Text style={styles.overviewNumber}>02</Text>
          <Text style={styles.overviewLabel}>Need attention</Text>
        </View>
      </View>

      <View style={styles.historyHeader}>
        <Text style={styles.sectionTitle}>Recent Scans</Text>
        <Text style={styles.historyCount}>3 scans</Text>
      </View>

      {scans.map((scan, index) => (
        <TouchableOpacity
          key={index}
          style={styles.scanCard}
          activeOpacity={0.8}
          onPress={() =>
            Alert.alert(
              "Demo Scan",
              "Detailed scan reports will be available in the next development stage."
            )
          }
        >
          <View style={styles.scanIcon}>
            <Ionicons name="globe-outline" size={21} color={COLORS.secondaryText} />
          </View>

          <View style={styles.scanInfo}>
            <Text style={styles.website}>{scan.website}</Text>
            <Text style={styles.scanDate}>{scan.date} · {scan.status}</Text>
          </View>

          <View style={styles.scoreContainer}>
            <Text style={[styles.score, { color: getScoreColor(scan.score) }]}>
              {scan.score}
            </Text>
            <Text style={styles.scoreLabel}>/100</Text>
          </View>

          <Ionicons name="chevron-forward" size={17} color={COLORS.secondaryText} />
        </TouchableOpacity>
      ))}

      <Text style={styles.disclaimer}>
        Demo data shown. Real scan history will appear after backend integration.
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
    paddingTop: 55,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
  },
  greeting: {
    color: COLORS.secondaryText,
    fontSize: 13,
  },
  username: {
    color: COLORS.white,
    fontSize: 23,
    fontWeight: "800",
    marginTop: 4,
  },
  logout: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: COLORS.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  banner: {
    backgroundColor: COLORS.surface,
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 30,
  },
  bannerIcon: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: COLORS.surfaceLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 17,
  },
  bannerTitle: {
    color: COLORS.white,
    fontSize: 21,
    fontWeight: "800",
  },
  bannerDescription: {
    color: COLORS.secondaryText,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 9,
    marginBottom: 8,
  },
  sectionTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 15,
  },
  overviewCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  overviewIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: COLORS.surfaceLight,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  overviewText: {
    flex: 1,
  },
  overviewNumber: {
    color: COLORS.white,
    fontSize: 21,
    fontWeight: "800",
  },
  overviewLabel: {
    color: COLORS.secondaryText,
    fontSize: 10,
    marginTop: 4,
  },
  overviewDivider: {
    height: 43,
    width: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: 12,
  },
  historyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  historyCount: {
    color: COLORS.secondaryText,
    fontSize: 12,
  },
  scanCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 11,
  },
  scanIcon: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },
  scanInfo: {
    flex: 1,
  },
  website: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "700",
  },
  scanDate: {
    color: COLORS.secondaryText,
    fontSize: 10,
    marginTop: 5,
  },
  scoreContainer: {
    alignItems: "center",
    marginRight: 10,
  },
  score: {
    fontSize: 19,
    fontWeight: "800",
  },
  scoreLabel: {
    color: COLORS.secondaryText,
    fontSize: 9,
  },
  disclaimer: {
    color: COLORS.secondaryText,
    fontSize: 10,
    lineHeight: 16,
    textAlign: "center",
    marginTop: 17,
  },
});
