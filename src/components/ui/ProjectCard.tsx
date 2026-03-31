import { Pressable, StyleSheet, Text, View } from "react-native";

import { useAppTheme } from "@/hooks/useAppTheme";
import { spacing } from "@/theme";
import { Project } from "@/types/project";

type ProjectCardProps = {
    project: Project;
    onPress?: () => void;
};

export function ProjectCard({ project, onPress }: ProjectCardProps) {
    const { colors } = useAppTheme();

    return (
        <Pressable
            onPress={onPress}
            style={[
                styles.card,
                {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                },
            ]}
        >
            <View style={styles.topRow}>
                <Text style={[styles.title, { color: colors.text }]}>{project.name}</Text>

                <View
                    style={[
                        styles.badge,
                        {
                            backgroundColor: colors.primary,
                        },
                    ]}
                >
                    <Text style={[styles.badgeText, { color: colors.buttonText }]}>
                        {project.status}
                    </Text>
                </View>
            </View>

            <Text style={[styles.description, { color: colors.textMuted }]}>
                {project.description}
            </Text>

            <View style={styles.metaRow}>
                <Text style={[styles.metaText, { color: colors.textMuted }]}>
                    Owner: {project.owner}
                </Text>
                <Text style={[styles.metaText, { color: colors.textMuted }]}>
                    Tasks: {project.taskCount}
                </Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        borderWidth: 1,
        borderRadius: 18,
        padding: spacing.md,
        marginBottom: spacing.md,
    },
    topRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: spacing.sm,
        marginBottom: spacing.sm,
    },
    title: {
        flex: 1,
        fontSize: 18,
        fontWeight: "700",
        lineHeight: 24,
    },
    badge: {
        borderRadius: 999,
        paddingHorizontal: 10,
        paddingVertical: 6,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: "700",
    },
    description: {
        fontSize: 15,
        lineHeight: 22,
        marginBottom: spacing.md,
    },
    metaRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: spacing.sm,
    },
    metaText: {
        fontSize: 13,
        fontWeight: "500",
    },
});