import { colors, spacing } from "@/theme";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>TaskFlow Mobile</Text>
      <Text style={styles.title}>Build tasks. Ship fast.</Text>
      <Text style={styles.subtitle}>
        This is the foundation of our production-ready mobile app.
      </Text>

      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>Create your first project</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
    justifyContent: "center",
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 14,
    marginBottom: spacing.sm,
    fontWeight: "600",
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: "700",
    marginBottom: spacing.sm,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: spacing.lg,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 14,
    alignItems: "center",
  },
  buttonText: {
    color: "#081120",
    fontSize: 16,
    fontWeight: "700",
  },
});
