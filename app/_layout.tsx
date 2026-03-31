import { Stack } from "expo-router";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import { useAuthStore } from "@/features/auth/useAuthStore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { AppProviders } from "@/providers/AppProviders";

export default function RootLayout() {
  const { isAuthenticated, hasHydrated } = useAuthStore();
  const { colors } = useAppTheme();

  if (!hasHydrated) {
    return (
      <View
        style={[
          styles.loadingContainer,
          { backgroundColor: colors.background },
        ]}
      >
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.loadingText, { color: colors.textMuted }]}>
          Loading session...
        </Text>
      </View>
    );
  }

  return (
    <AppProviders>
      <Stack screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="project/[id]" />
          </>
        ) : (
          <Stack.Screen name="(auth)" />
        )}
      </Stack>
    </AppProviders>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
  },
});