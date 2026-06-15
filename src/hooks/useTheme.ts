import { Colors } from "../constants/colors";

export interface Theme {
  background: string;
  surface: string;
  primary: string;
  secondary: string;
  text: string;
  textMuted: string;
  success: string;
  danger: string;
  border: string;
}

const lightTheme: Theme = {
  background: Colors.background,
  surface: Colors.surfaceElevated,
  primary: Colors.primary,
  secondary: Colors.secondary,
  text: Colors.text,
  textMuted: Colors.textMuted,
  success: Colors.success,
  danger: Colors.danger,
  border: Colors.border,
};

export function useTheme(): Theme {
  return lightTheme;
}
