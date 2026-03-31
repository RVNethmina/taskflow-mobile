import { AppButton } from "@/components/ui/AppButton";
import { useAppTheme } from "@/hooks/useAppTheme";
import { spacing } from "@/theme";
import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const { colors, isDark } = useAppTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      <Text
        style={[
          styles.eyebrow,
          {
            color: colors.primary,
          },
        ]}
      >
        TaskFlow Mobile
      </Text>

      <Text
        style={[
          styles.title,
          {
            color: colors.text,
          },
        ]}
      >
        Build tasks. Ship fast.
      </Text>

      <Text
        style={[
          styles.subtitle,
          {
            color: colors.textMuted,
          },
        ]}
      >
        Current theme: {isDark ? "Dark" : "Light"}
      </Text>

      <AppButton title="Create your first project" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: "center",
  },
  eyebrow: {
    fontSize: 14,
    marginBottom: spacing.sm,
    fontWeight: "600",
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: spacing.lg,
  },
});
