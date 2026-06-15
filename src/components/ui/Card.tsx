import React from "react";
import { View, TouchableOpacity, ViewProps, StyleSheet } from "react-native";
import { Colors } from "../../constants/colors";

type Variant = "default" | "elevated" | "outlined" | "filled";

interface CardProps extends ViewProps {
  variant?: Variant;
  onPress?: () => void;
  padding?: number;
  radius?: number;
}

export const Card: React.FC<CardProps> = ({
  variant = "default",
  onPress,
  padding = 16,
  radius = 16,
  style,
  children,
  ...props
}) => {
  const cardStyle = [
    {
      backgroundColor:
        variant === "filled" ? Colors.surface : Colors.surfaceElevated,
      borderRadius: radius,
      padding,
      borderWidth: variant === "outlined" ? 1.5 : variant === "default" ? 1 : 0,
      borderColor: variant === "outlined" ? Colors.primary : Colors.border,
      shadowColor: variant === "elevated" ? Colors.shadow : "transparent",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: variant === "elevated" ? 1 : 0,
      shadowRadius: 12,
      elevation: variant === "elevated" ? 4 : 0,
    },
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onPress}
        style={cardStyle}
        {...(props as React.ComponentProps<typeof TouchableOpacity>)}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={cardStyle} {...props}>
      {children}
    </View>
  );
};
