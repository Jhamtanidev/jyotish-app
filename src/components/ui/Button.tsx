import React from "react";
import {
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  View,
  TouchableOpacityProps,
} from "react-native";
import { Colors } from "../../constants/colors";
import { AppText } from "./Text";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends TouchableOpacityProps {
  variant?: Variant;
  size?: Size;
  label: string;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantConfig: Record<Variant, { bg: string; border: string; textColor: string }> = {
  primary: { bg: Colors.primary, border: Colors.primary, textColor: Colors.white },
  secondary: { bg: Colors.surface, border: Colors.border, textColor: Colors.text },
  outline: { bg: "transparent", border: Colors.primary, textColor: Colors.primary },
  ghost: { bg: "transparent", border: "transparent", textColor: Colors.primary },
  danger: { bg: Colors.danger, border: Colors.danger, textColor: Colors.white },
};

const sizeConfig: Record<Size, { paddingV: number; paddingH: number; fontSize: number; radius: number }> = {
  sm: { paddingV: 8, paddingH: 16, fontSize: 13, radius: 8 },
  md: { paddingV: 12, paddingH: 24, fontSize: 14, radius: 12 },
  lg: { paddingV: 16, paddingH: 32, fontSize: 16, radius: 14 },
};

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  label,
  loading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  disabled,
  style,
  ...props
}) => {
  const vc = variantConfig[variant];
  const sc = sizeConfig[size];

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={disabled || loading}
      style={[
        {
          backgroundColor: vc.bg,
          borderColor: vc.border,
          borderWidth: 1.5,
          borderRadius: sc.radius,
          paddingVertical: sc.paddingV,
          paddingHorizontal: sc.paddingH,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          opacity: disabled ? 0.5 : 1,
        },
        fullWidth && { width: "100%" },
        style,
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator size="small" color={vc.textColor} />
      ) : (
        <>
          {leftIcon}
          <AppText
            variant={size === "lg" ? "h4" : "body"}
            weight="medium"
            color={vc.textColor}
          >
            {label}
          </AppText>
          {rightIcon}
        </>
      )}
    </TouchableOpacity>
  );
};
