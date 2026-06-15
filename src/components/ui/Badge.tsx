import React from "react";
import { View, ViewProps } from "react-native";
import { Colors } from "../../constants/colors";
import { AppText } from "./Text";

type BadgeVariant = "primary" | "success" | "warning" | "danger" | "info" | "muted";

interface BadgeProps extends ViewProps {
  label: string;
  variant?: BadgeVariant;
  dot?: boolean;
}

const badgeColors: Record<BadgeVariant, { bg: string; text: string; dot: string }> = {
  primary: { bg: "#FFF0E6", text: Colors.primary, dot: Colors.primary },
  success: { bg: "#E8F5E9", text: Colors.success, dot: Colors.success },
  warning: { bg: "#FFF8E1", text: Colors.warning, dot: Colors.warning },
  danger: { bg: "#FFEBEE", text: Colors.danger, dot: Colors.danger },
  info: { bg: "#E3F2FD", text: Colors.info, dot: Colors.info },
  muted: { bg: Colors.surface, text: Colors.textMuted, dot: Colors.textMuted },
};

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = "primary",
  dot = false,
  style,
  ...props
}) => {
  const bc = badgeColors[variant];
  return (
    <View
      style={[
        {
          backgroundColor: bc.bg,
          borderRadius: 20,
          paddingHorizontal: 10,
          paddingVertical: 4,
          flexDirection: "row",
          alignItems: "center",
          gap: 5,
          alignSelf: "flex-start",
        },
        style,
      ]}
      {...props}
    >
      {dot && (
        <View
          style={{
            width: 6,
            height: 6,
            borderRadius: 3,
            backgroundColor: bc.dot,
          }}
        />
      )}
      <AppText variant="caption" weight="medium" color={bc.text}>
        {label}
      </AppText>
    </View>
  );
};
