
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../constants/theme";

export default function ScoreCircle({ score }) {
  const color =
    score >= 80
      ? COLORS.success
      : score >= 50
      ? COLORS.warning
      : COLORS.danger;

  return (
    <View style={[styles.circle, { borderColor: color }]}>
      <Text style={[styles.score, { color }]}>
        {score}
      </Text>

      <Text style={styles.outOf}>OUT OF 100</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    width: 155,
    height: 155,
    borderRadius: 80,
    borderWidth: 8,
    backgroundColor: COLORS.surface,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
  },
  score: {
    fontSize: 43,
    fontWeight: "800",
  },
  outOf: {
    color: COLORS.secondaryText,
    fontSize: 10,
    fontWeight: "700",
    marginTop: 3,
    letterSpacing: 1,
  },
});
