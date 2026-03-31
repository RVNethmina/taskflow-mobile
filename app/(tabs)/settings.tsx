import { StyleSheet, Text, View } from "react-native";

import { AppButton } from "@/components/ui/AppButton";
import { useAuthStore } from "@/features/auth/useAuthStore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { spacing } from "@/theme";

export default function SettingsScreen() {
  const { colors, isDark } = useAppTheme();
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);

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
          styles.title,
          {
            color: colors.text,
          },
        ]}
      >
        Settings
      </Text>

      <Text
        style={[
          styles.subtitle,
          {
            color: colors.textMuted,
          },
        ]}
      >
        Active theme: {isDark ? "Dark" : "Light"}
      </Text>

      <Text
        style={[
          styles.subtitle,
          {
            color: colors.textMuted,
          },
        ]}
      >
        Signed in as: {user?.email ?? "No user"}
      </Text>

      <View style={styles.buttonWrapper}>
        <AppButton title="Sign Out" onPress={signOut} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: spacing.sm,
  },
  buttonWrapper: {
    marginTop: spacing.lg,
  },
});