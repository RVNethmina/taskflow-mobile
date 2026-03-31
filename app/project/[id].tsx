import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { getProjectById } from "@/features/projects/projectsApi";
import { useAppTheme } from "@/hooks/useAppTheme";
import { spacing } from "@/theme";

export default function ProjectDetailsScreen() {
    const { colors } = useAppTheme();
    const router = useRouter();
    const params = useLocalSearchParams<{ id: string }>();

    const {
        data: project,
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ["project", params.id],
        queryFn: () => getProjectById(params.id),
        enabled: !!params.id,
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
                    Loading project details...
                </Text>
            </View>
        );
    }

    if (isError || !project) {
        return (
            <View
                style={[
                    styles.centeredContainer,
                    { backgroundColor: colors.background },
                ]}
            >
                <Text style={[styles.title, { color: colors.text }]}>
                    Project not available
                </Text>
                <Text style={[styles.helperText, { color: colors.textMuted }]}>
                    {error instanceof Error ? error.message : "Unknown error"}
                </Text>

                <Pressable
                    style={[
                        styles.backButton,
                        {
                            backgroundColor: colors.primary,
                        },
                    ]}
                    onPress={() => router.back()}
                >
                    <Text style={[styles.backButtonText, { color: colors.buttonText }]}>
                        Go Back
                    </Text>
                </Pressable>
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
            <Pressable onPress={() => router.back()}>
                <Text style={[styles.backLink, { color: colors.primary }]}>
                    ← Back to Projects
                </Text>
            </Pressable>

            <Text style={[styles.title, { color: colors.text }]}>{project.name}</Text>

            <Text style={[styles.description, { color: colors.textMuted }]}>
                {project.description}
            </Text>

            <View
                style={[
                    styles.infoCard,
                    {
                        backgroundColor: colors.card,
                        borderColor: colors.border,
                    },
                ]}
            >
                <Text style={[styles.infoLabel, { color: colors.textMuted }]}>
                    Status
                </Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>
                    {project.status}
                </Text>

                <Text style={[styles.infoLabel, { color: colors.textMuted }]}>
                    Owner
                </Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>
                    {project.owner}
                </Text>

                <Text style={[styles.infoLabel, { color: colors.textMuted }]}>
                    Total Tasks
                </Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>
                    {project.taskCount}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: spacing.lg,
        paddingTop: spacing.xl,
    },
    centeredContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: spacing.lg,
    },
    backLink: {
        fontSize: 15,
        fontWeight: "600",
        marginBottom: spacing.lg,
    },
    title: {
        fontSize: 30,
        fontWeight: "700",
        marginBottom: spacing.md,
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
        marginBottom: spacing.xl,
    },
    infoCard: {
        borderWidth: 1,
        borderRadius: 18,
        padding: spacing.lg,
    },
    infoLabel: {
        fontSize: 13,
        fontWeight: "600",
        marginBottom: 4,
        textTransform: "uppercase",
    },
    infoValue: {
        fontSize: 18,
        fontWeight: "700",
        marginBottom: spacing.md,
    },
    helperText: {
        marginTop: spacing.sm,
        fontSize: 15,
        textAlign: "center",
    },
    backButton: {
        marginTop: spacing.lg,
        paddingHorizontal: 18,
        paddingVertical: 14,
        borderRadius: 14,
    },
    backButtonText: {
        fontSize: 16,
        fontWeight: "700",
    },
});