import React from "react";
import { Text as RNText, TextProps, StyleSheet } from "react-native";
import { Colors } from "../../constants/colors";

type Variant = "h1" | "h2" | "h3" | "h4" | "body" | "bodySmall" | "caption" | "label";
type Weight = "regular" | "medium" | "bold";

interface AppTextProps extends TextProps {
  variant?: Variant;
  weight?: Weight;
  color?: string;
  center?: boolean;
  muted?: boolean;
}

const variantStyles: Record<Variant, object> = {
  h1: { fontSize: 28, lineHeight: 36 },
  h2: { fontSize: 22, lineHeight: 30 },
  h3: { fontSize: 18, lineHeight: 26 },
  h4: { fontSize: 16, lineHeight: 24 },
  body: { fontSize: 14, lineHeight: 22 },
  bodySmall: { fontSize: 13, lineHeight: 20 },
  caption: { fontSize: 11, lineHeight: 16 },
  label: { fontSize: 12, lineHeight: 18, letterSpacing: 0.3 },
};

const weightStyles: Record<Weight, object> = {
  regular: { fontWeight: "400" },
  medium: { fontWeight: "500" },
  bold: { fontWeight: "700" },
};

export const AppText: React.FC<AppTextProps> = ({
  variant = "body",
  weight = "regular",
  color,
  center,
  muted,
  style,
  children,
  ...props
}) => {
  return (
    <RNText
      style={[
        variantStyles[variant],
        weightStyles[weight],
        { color: color ?? (muted ? Colors.textMuted : Colors.text) },
        center && { textAlign: "center" },
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
};
