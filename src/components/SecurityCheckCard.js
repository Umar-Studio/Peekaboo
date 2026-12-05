
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";

export default function SecurityCheckCard({
  title,
  description,
  passed,
  onPress,
}) {
  const color = passed ? COLORS.success : COLORS.danger;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={[styles.iconContainer, { backgroundColor: color + "18" }]}>
        <Ionicons
          name={passed ? "checkmark-circle" : "alert-circle"}
          size={23}
          color={color}
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      <View style={styles.right}>
        <Text style={[styles.status, { color }]}>
          {passed ? "PASS" : "FAIL"}
        </Text>
        <Ionicons
          name="chevron-forward"
          size={17}
          color={COLORS.secondaryText}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 11,
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  title: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "700",
  },
  description: {
    color: COLORS.secondaryText,
    fontSize: 10,
    marginTop: 5,
  },
  right: {
    alignItems: "flex-end",
    gap: 5,
  },
  status: {
    fontSize: 10,
    fontWeight: "800",
  },
});
