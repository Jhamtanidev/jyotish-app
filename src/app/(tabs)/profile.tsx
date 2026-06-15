import { Ionicons } from "@expo/vector-icons";
import Constants from "expo-constants";
import { useRouter } from "expo-router";
import React from "react";
import { Linking, ScrollView, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { LanguagePicker } from "../../components/shared/LanguagePicker";
import { Badge } from "../../components/ui/Badge";
import { Card } from "../../components/ui/Card";
import { AppText } from "../../components/ui/Text";
import { Colors } from "../../constants/colors";
import { RASHIS } from "../../data/rashiData";
import { useLanguage } from "../../hooks/useLanguage";
import { useUserStore } from "../../store/userStore";
import { RASHIS as RASHI_KEYS } from "../../utils/kundli";

function Row({
  icon,
  label,
  rightLabel,
  onPress,
  danger,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  rightLabel?: string;
  onPress?: () => void;
  danger?: boolean;
}) {
  return (
    <TouchableOpacity
      activeOpacity={onPress ? 0.7 : 1}
      onPress={onPress}
      disabled={!onPress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
      }}
    >
      <View
        style={{
          width: 36,
          height: 36,
          borderRadius: 18,
          backgroundColor: danger ? "#FFEBEE" : Colors.surface,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Ionicons name={icon} size={18} color={danger ? Colors.danger : Colors.primary} />
      </View>
      <AppText variant="body" weight="medium" style={{ flex: 1 }} color={danger ? Colors.danger : Colors.text}>
        {label}
      </AppText>
      {rightLabel && (
        <AppText variant="bodySmall" muted>
          {rightLabel}
        </AppText>
      )}
      {onPress && <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />}
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const { t, isEnglish, currentLangMeta } = useLanguage();
  const router = useRouter();
  const profile = useUserStore((s) => s.profile);

  const rashiId = profile?.zodiacSign
    ? RASHI_KEYS.indexOf(profile.zodiacSign as (typeof RASHI_KEYS)[number])
    : -1;
  const rashi = rashiId >= 0 ? RASHIS[rashiId] : null;

  const appVersion = Constants.expoConfig?.version ?? "1.0.0";

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }} edges={["top"]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 16,
            paddingTop: 8,
            marginBottom: 14,
          }}
        >
          <AppText variant="h2" weight="bold">
            {t("profile.title")}
          </AppText>
          <LanguagePicker />
        </View>

        <View style={{ paddingHorizontal: 16 }}>
          {/* User card */}
          <Card variant="elevated" style={{ marginBottom: 14 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
              <View
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 32,
                  backgroundColor: "#FFF0E6",
                  alignItems: "center",
                  justifyContent: "center",
                  borderWidth: 2,
                  borderColor: Colors.primary,
                }}
              >
                <AppText style={{ fontSize: 32, lineHeight: 40 }}>
                  {rashi ? rashi.emoji : "🙏"}
                </AppText>
              </View>
              <View style={{ flex: 1 }}>
                <AppText variant="h3" weight="bold">
                  {profile?.name || (isEnglish ? "Welcome" : "नमस्ते")}
                </AppText>
                {rashi ? (
                  <AppText variant="bodySmall" muted>
                    {isEnglish ? rashi.nameEn : rashi.nameHi} · {rashi.dates}
                  </AppText>
                ) : (
                  <AppText variant="bodySmall" muted>
                    {isEnglish ? "Generate your Kundli to see your rashi" : "अपनी कुंडली बनाकर राशि देखें"}
                  </AppText>
                )}
                {profile?.dob && (
                  <AppText variant="caption" muted style={{ marginTop: 2 }}>
                    🎂 {profile.dob} · 📍 {profile.pob}
                  </AppText>
                )}
              </View>
            </View>
            {!profile?.name && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => router.push("/(tabs)/kundli")}
                style={{
                  marginTop: 12,
                  backgroundColor: Colors.primary,
                  paddingVertical: 10,
                  borderRadius: 10,
                  alignItems: "center",
                }}
              >
                <AppText variant="bodySmall" weight="bold" color={Colors.white}>
                  {t("kundli.generate")}
                </AppText>
              </TouchableOpacity>
            )}
          </Card>

          {/* Settings */}
          <AppText variant="label" muted style={{ marginBottom: 6, marginLeft: 4 }}>
            {isEnglish ? "SETTINGS" : "सेटिंग्स"}
          </AppText>
          <Card style={{ marginBottom: 14, padding: 0, paddingHorizontal: 14 }}>
            <Row
              icon="language"
              label={t("profile.language")}
              rightLabel={currentLangMeta?.label}
              onPress={() => router.push("/(tabs)/profile")}
            />
            <Row
              icon="notifications"
              label={t("profile.notifications")}
              rightLabel={t("common.done")}
            />
            <Row icon="star" label={t("profile.premium")} rightLabel={t("common.free")} />
            <Row
              icon="shield-checkmark"
              label={isEnglish ? "Privacy Policy" : "गोपनीयता नीति"}
              rightLabel={isEnglish ? "On-device" : "डिवाइस पर"}
              onPress={() => router.push("/privacy")}
            />
            <View style={{ marginBottom: -1 }}>
              <Row
                icon="document-text"
                label={isEnglish ? "Terms of Use" : "नियम व शर्तें"}
                onPress={() => router.push("/terms")}
              />
            </View>
          </Card>

          {/* About */}
          <AppText variant="label" muted style={{ marginBottom: 6, marginLeft: 4 }}>
            {t("about.title").toUpperCase()}
          </AppText>

          <Card style={{ marginBottom: 12 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <AppText style={{ fontSize: 24, lineHeight: 32 }}>🕉️</AppText>
              <View style={{ flex: 1 }}>
                <AppText variant="h4" weight="bold">
                  {t("app.name")}
                </AppText>
                <AppText variant="caption" muted>
                  {t("about.version")} {appVersion}
                </AppText>
              </View>
              <Badge label="SDK 54" variant="muted" />
            </View>
            <AppText variant="body" color={Colors.textSecondary}>
              {t("app.tagline")}
            </AppText>
          </Card>

          <Card style={{ marginBottom: 12 }}>
            <AppText variant="h4" weight="bold" style={{ marginBottom: 6 }}>
              ✨ {t("about.what_is")}
            </AppText>
            <AppText variant="body" color={Colors.textSecondary}>
              {t("about.what_is_desc")}
            </AppText>
          </Card>

          <Card style={{ marginBottom: 12 }}>
            <AppText variant="h4" weight="bold" style={{ marginBottom: 6 }}>
              🔭 {t("about.calculations")}
            </AppText>
            <AppText variant="body" color={Colors.textSecondary} style={{ marginBottom: 10 }}>
              {t("about.calculations_desc")}
            </AppText>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
              <Badge label="Lahiri Ayanamsa" variant="primary" />
              <Badge label="Sidereal" variant="info" />
              <Badge label="astronomy-engine" variant="muted" />
            </View>
          </Card>

          <Card
            style={{
              marginBottom: 12,
              backgroundColor: "#FFF8EE",
              borderLeftWidth: 4,
              borderLeftColor: Colors.primary,
            }}
          >
            <AppText variant="h4" weight="bold" color={Colors.primaryDark} style={{ marginBottom: 6 }}>
              🔐 {t("profile.privacy")}
            </AppText>
            <AppText variant="body" color={Colors.textSecondary}>
              {t("about.privacy_desc")}
            </AppText>
          </Card>

          <Card style={{ marginBottom: 12 }}>
            <AppText variant="h4" weight="bold" style={{ marginBottom: 6 }}>
              🙏 {t("about.credits")}
            </AppText>
            <AppText variant="body" color={Colors.textSecondary}>
              {isEnglish ? "Made with care in India 🇮🇳" : "भारत में सादर निर्मित 🇮🇳"}
            </AppText>
          </Card>

          <Card>
            <View style={{ marginBottom: -1 }}>
              <Row
                icon="mail"
                label={isEnglish ? "Feedback" : "प्रतिक्रिया"}
                onPress={() =>
                  Linking.openURL("mailto:support@aapkajyotish.app?subject=Aapka%20Jyotish%20Feedback")
                }
              />
            </View>
          </Card>

          <AppText variant="caption" center muted style={{ marginTop: 20 }}>
            {t("about.made_with")}
          </AppText>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
