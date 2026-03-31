import { useAppTheme } from "@/hooks/useAppTheme";
import { Pressable, StyleSheet, Text } from "react-native";

type AppButtonProps = {
  title: string;
  onPress?: () => void;
};

export function AppButton({ title, onPress }: AppButtonProps) {
  const { colors } = useAppTheme();

  return (
    <Pressable
      style={[
        styles.button,
        {
          backgroundColor: colors.primary,
        },
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.text,
          {
            color: colors.buttonText,
          },
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 14,
    alignItems: "center",
  },
  text: {
    fontSize: 16,
    fontWeight: "700",
  },
});
