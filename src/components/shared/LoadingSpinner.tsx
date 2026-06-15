import React from "react";
import { View, ActivityIndicator } from "react-native";
import { Colors } from "../../constants/colors";
import { AppText } from "../ui/Text";

interface LoadingSpinnerProps {
  message?: string;
  fullScreen?: boolean;
  color?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  message,
  fullScreen = false,
  color = Colors.primary,
}) => {
  return (
    <View
      style={{
        flex: fullScreen ? 1 : undefined,
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        gap: 12,
      }}
    >
      <ActivityIndicator size="large" color={color} />
      {message && (
        <AppText variant="bodySmall" muted center>
          {message}
        </AppText>
      )}
    </View>
  );
};
