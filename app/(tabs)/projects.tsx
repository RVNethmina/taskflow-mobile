import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { ProjectCard } from "@/components/ui/ProjectCard";
import { getProjects } from "@/features/projects/projectsApi";
import { useAppTheme } from "@/hooks/useAppTheme";
import { spacing } from "@/theme";

export default function ProjectsScreen() {
  const { colors } = useAppTheme();
  const router = useRouter();

  const {
    data: projects,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["projects"],
    queryFn: getProjects,
  });

  if (isLoading) {
    return (
      <View
        style={[
          styles.centeredContainer,
          { backgroundColor: colors.background },
        ]}
      >
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.helperText, { color: colors.textMuted }]}>
          Loading projects...
        </Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View
        style={[
          styles.centeredContainer,
          { backgroundColor: colors.background },
        ]}
      >
        <Text style={[styles.errorTitle, { color: colors.text }]}>
          Could not load projects
        </Text>
        <Text style={[styles.helperText, { color: colors.textMuted }]}>
          {error instanceof Error ? error.message : "Unknown error"}
        </Text>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      <Text style={[styles.title, { color: colors.text }]}>Projects</Text>
      <Text style={[styles.subtitle, { color: colors.textMuted }]}>
        Tap a project to view more details.
      </Text>

      <FlatList
        data={projects}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ProjectCard
            project={item}
            onPress={() => router.push({ pathname: "/project/[id]", params: { id: item.id } })}
          />
        )}
        ListEmptyComponent={
          <Text style={[styles.helperText, { color: colors.textMuted }]}>
            No projects found.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  centeredContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.lg,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: spacing.lg,
  },
  listContent: {
    paddingBottom: spacing.xl,
  },
  helperText: {
    marginTop: spacing.sm,
    fontSize: 15,
    textAlign: "center",
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: "700",
  },
});