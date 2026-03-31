import { AppButton } from "@/components/ui/AppButton";
import { useAppTheme } from "@/hooks/useAppTheme";
import { spacing } from "@/theme";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const { colors, isDark } = useAppTheme();
  const router = useRouter();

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

      <AppButton
        title="Go to Sign In"
        onPress={() => router.push("/sign-in")}
      />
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
