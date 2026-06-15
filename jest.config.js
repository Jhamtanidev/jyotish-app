/**
 * Jest config for jyotish-app utility tests.
 *
 * We use jest-expo preset for babel-jest (handles .ts) + the right
 * transformIgnorePatterns. Tests run with TZ=Asia/Kolkata pinned so the
 * sample IST birth-times produce deterministic results regardless of the
 * developer's machine timezone.
 */
module.exports = {
  preset: "jest-expo",
  setupFiles: ["<rootDir>/jest.setup.js"],
  testMatch: ["<rootDir>/src/**/__tests__/**/*.test.ts"],
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json"],
  // Speed: utility tests don't need a real DOM.
  testEnvironment: "node",
  transformIgnorePatterns: [
    "node_modules/(?!((jest-)?react-native|@react-native(-community)?|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg))",
  ],
};
