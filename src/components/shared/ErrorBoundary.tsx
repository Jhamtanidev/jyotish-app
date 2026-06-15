import React from "react";
import { TouchableOpacity, View } from "react-native";

import { Colors } from "../../constants/colors";
import { AppText } from "../ui/Text";

interface Props {
  children: React.ReactNode;
  /** Override the user-facing message. */
  fallbackMessage?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * Wraps a subtree so a single bad calculation can't white-screen the app.
 * Shows a calm Hindi+English error card with a "try again" button instead.
 */
export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    // Stays in the dev log; we never ship errors to a server.
    console.warn("[ErrorBoundary]", error?.message, info.componentStack);
  }

  reset = () => this.setState({ hasError: false, error: null });

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.background,
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        }}
      >
        <AppText style={{ fontSize: 48, lineHeight: 56 }}>🙏</AppText>
        <AppText variant="h3" weight="bold" center style={{ marginTop: 10 }}>
          कुछ गलत हुआ
        </AppText>
        <AppText variant="body" muted center style={{ marginTop: 6, marginBottom: 22 }}>
          {this.props.fallbackMessage ??
            "गणना में त्रुटि हुई। कृपया पुनः प्रयास करें।\nSomething went wrong. Please try again."}
        </AppText>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={this.reset}
          style={{
            backgroundColor: Colors.primary,
            paddingHorizontal: 28,
            paddingVertical: 12,
            borderRadius: 12,
          }}
        >
          <AppText variant="body" weight="bold" color={Colors.white}>
            पुनः प्रयास करें · Retry
          </AppText>
        </TouchableOpacity>
      </View>
    );
  }
}
