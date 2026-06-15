import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useCallback, useMemo, useState } from "react";
import { RefreshControl, ScrollView, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { LanguagePicker } from "../../components/shared/LanguagePicker";
import { Badge } from "../../components/ui/Badge";
import { Card } from "../../components/ui/Card";
import { AppText } from "../../components/ui/Text";
import { Colors } from "../../constants/colors";
import { getNakshatraById } from "../../data/nakshatraData";
import { RASHIS } from "../../data/rashiData";
import { useLanguage } from "../../hooks/useLanguage";
import { useUserStore } from "../../store/userStore";
import { RASHIS as RASHI_KEYS } from "../../utils/kundli";
import { getDailyRashifal } from "../../utils/rashifalEngine";
import { getMoonNakshatra, getTithi, getYoga } from "../../utils/vedic";

function getGreetingKey(hour: number): string {
  if (hour >= 5 && hour < 12) return "home.greeting_morning";
  if (hour >= 12 && hour < 17) return "home.greeting_afternoon";
  if (hour >= 17 && hour < 21) return "home.greeting_evening";
  return "home.greeting_night";
}

export default function HomeScreen() {
  const { t, isEnglish } = useLanguage();
  const router = useRouter();
  const profile = useUserStore((s) => s.profile);
  const setProfile = useUserStore((s) => s.setProfile);

  const [now, setNow] = useState(() => new Date());
  const [refreshing, setRefreshing] = useState(false);
  const [nakshatraExpanded, setNakshatraExpanded] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setNow(new Date());
    setTimeout(() => setRefreshing(false), 400);
  }, []);

  const panchang = useMemo(
    () => ({
      tithi: getTithi(now),
      nakshatra: getMoonNakshatra(now),
      yoga: getYoga(now),
    }),
    [now]
  );

  const todayNakshatra = getNakshatraById(panchang.nakshatra.index);

  const profileRashiId = profile?.zodiacSign
    ? RASHI_KEYS.indexOf(profile.zodiacSign as (typeof RASHI_KEYS)[number])
    : -1;
  const userRashi = profileRashiId >= 0 ? RASHIS[profileRashiId] : null;

  const miniRashifal = useMemo(
    () => (profileRashiId >= 0 ? getDailyRashifal(now, profileRashiId) : null),
    [now, profileRashiId]
  );

  const pickRashi = (id: number) => {
    setProfile({
      name: profile?.name ?? "",
      dob: profile?.dob ?? "",
      tob: profile?.tob ?? "",
      pob: profile?.pob ?? "",
      zodiacSign: RASHI_KEYS[id],
      isPremium: profile?.isPremium ?? false,
    });
    router.push({ pathname: "/(tabs)/rashifal", params: { rashi: String(id) } });
  };

  const rashiName = (r: (typeof RASHIS)[number]) => (isEnglish ? r.nameEn : r.nameHi);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }} edges={["top"]}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />
        }
      >
        {/* Greeting header */}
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
          <View style={{ flex: 1 }}>
            <AppText variant="caption" muted>
              🙏 {t(getGreetingKey(now.getHours()))}
            </AppText>
            <AppText variant="h2" weight="bold">
              {profile?.name ? profile.name : t("app.name")}
            </AppText>
          </View>
          <LanguagePicker />
        </View>

        <View style={{ paddingHorizontal: 16 }}>
          {/* Panchang strip */}
          <Card
            variant="elevated"
            style={{ marginBottom: 16 }}
            onPress={() => router.push("/(tabs)/panchang")}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 10,
              }}
            >
              <AppText variant="h4" weight="bold">
                📅 {t("home.todays_panchang")}
              </AppText>
              <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
            </View>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              <Badge
                label={`${t("panchang.tithi")}: ${isEnglish ? panchang.tithi.nameEn : panchang.tithi.name}`}
              />
              <Badge
                label={`${t("panchang.nakshatra")}: ${isEnglish ? todayNakshatra.nameEn : todayNakshatra.nameHi}`}
                variant="info"
              />
              <Badge
                label={`${t("panchang.yoga")}: ${isEnglish ? panchang.yoga.nameEn : panchang.yoga.name}`}
                variant="success"
              />
              <Badge label={`${t("panchang.sunrise")}: ~6:00`} variant="warning" />
              <Badge label={`${t("panchang.sunset")}: ~18:30`} variant="muted" />
            </View>
          </Card>

          {/* User rashi card / rashi picker */}
          {userRashi && miniRashifal ? (
            <Card
              style={{ marginBottom: 16 }}
              onPress={() =>
                router.push({
                  pathname: "/(tabs)/rashifal",
                  params: { rashi: String(profileRashiId) },
                })
              }
            >
              <View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 8 }}>
                <AppText style={{ fontSize: 36, lineHeight: 44 }}>{userRashi.emoji}</AppText>
                <View style={{ flex: 1 }}>
                  <AppText variant="caption" muted>
                    {isEnglish ? "Your Rashi" : "आपकी राशि"}
                  </AppText>
                  <AppText variant="h3" weight="bold">
                    {rashiName(userRashi)} {userRashi.symbol}
                  </AppText>
                </View>
              </View>
              <AppText variant="body" color={Colors.textSecondary} numberOfLines={2}>
                {isEnglish ? miniRashifal.general.en : miniRashifal.general.hi}
              </AppText>
              <AppText variant="bodySmall" weight="medium" color={Colors.primary} style={{ marginTop: 6 }}>
                {isEnglish ? "Read more →" : "और पढ़ें →"}
              </AppText>
            </Card>
          ) : (
            <Card style={{ marginBottom: 16 }}>
              <AppText variant="h4" weight="bold" style={{ marginBottom: 4 }}>
                {isEnglish ? "Choose your rashi" : "अपनी राशि चुनें"}
              </AppText>
              <AppText variant="caption" muted style={{ marginBottom: 12 }}>
                {isEnglish
                  ? "Tap your rashi to see today's rashifal"
                  : "आज का राशिफल देखने के लिए अपनी राशि चुनें"}
              </AppText>
              <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                {RASHIS.map((r) => (
                  <TouchableOpacity
                    key={r.id}
                    activeOpacity={0.7}
                    onPress={() => pickRashi(r.id)}
                    style={{ width: "25%", alignItems: "center", marginBottom: 12 }}
                  >
                    <AppText style={{ fontSize: 26, lineHeight: 34 }}>{r.emoji}</AppText>
                    <AppText variant="caption" center numberOfLines={1}>
                      {rashiName(r)}
                    </AppText>
                  </TouchableOpacity>
                ))}
              </View>
            </Card>
          )}

          {/* Quick actions */}
          <View style={{ flexDirection: "row", gap: 10, marginBottom: 16 }}>
            <Card
              variant="filled"
              style={{ flex: 1, alignItems: "center" }}
              onPress={() => router.push("/(tabs)/kundli")}
            >
              <Ionicons name="document-text" size={26} color={Colors.primary} />
              <AppText variant="bodySmall" weight="medium" center style={{ marginTop: 6 }}>
                {t("kundli.generate")}
              </AppText>
            </Card>
            <Card
              variant="filled"
              style={{ flex: 1, alignItems: "center" }}
              onPress={() => router.push("/match")}
            >
              <Ionicons name="heart-circle" size={26} color={Colors.primary} />
              <AppText variant="bodySmall" weight="medium" center style={{ marginTop: 6 }}>
                {t("kundli.match")}
              </AppText>
            </Card>
          </View>

          {/* Today's nakshatra */}
          <Card style={{ marginBottom: 16 }} onPress={() => setNakshatraExpanded((v) => !v)}>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <AppText variant="h4" weight="bold">
                🌙 {isEnglish ? "Today's Nakshatra" : "आज का नक्षत्र"}
              </AppText>
              <Ionicons
                name={nakshatraExpanded ? "chevron-up" : "chevron-down"}
                size={18}
                color={Colors.textMuted}
              />
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginTop: 8 }}>
              <AppText variant="h3" weight="bold" color={Colors.primary}>
                {isEnglish ? todayNakshatra.nameEn : todayNakshatra.nameHi}
              </AppText>
              <Badge label={`${isEnglish ? "Pada" : "पद"} ${panchang.nakshatra.pada}`} variant="info" />
            </View>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
              <Badge
                label={`${isEnglish ? "Lord" : "स्वामी"}: ${isEnglish ? todayNakshatra.lordEn : todayNakshatra.lordHi}`}
                variant="primary"
              />
              <Badge label={`${isEnglish ? "Deity" : "देवता"}: ${todayNakshatra.deity}`} variant="muted" />
              <Badge label={`${isEnglish ? "Gana" : "गण"}: ${todayNakshatra.ganaHi}`} variant="success" />
            </View>
            {nakshatraExpanded && (
              <View style={{ marginTop: 10 }}>
                <AppText variant="body" color={Colors.textSecondary}>
                  {isEnglish ? todayNakshatra.natureEn : todayNakshatra.natureHi}
                </AppText>
                <AppText variant="caption" muted style={{ marginTop: 6 }}>
                  {isEnglish ? "Symbol" : "प्रतीक"}: {todayNakshatra.symbol} ·{" "}
                  {isEnglish ? "Letters" : "नाम अक्षर"}: {todayNakshatra.luckyLetterHi}
                </AppText>
              </View>
            )}
          </Card>

          {/* All 12 rashis grid */}
          <AppText variant="h4" weight="bold" style={{ marginBottom: 10 }}>
            ✨ {isEnglish ? "All Rashis" : "सभी राशियां"}
          </AppText>
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 10,
              justifyContent: "space-between",
            }}
          >
            {RASHIS.map((r) => (
              <Card
                key={r.id}
                variant="filled"
                padding={10}
                style={{ width: "23%", alignItems: "center" }}
                onPress={() => router.push(`/rashi/${r.id}`)}
              >
                <AppText style={{ fontSize: 24, lineHeight: 32 }}>{r.emoji}</AppText>
                <AppText variant="caption" weight="medium" center numberOfLines={1}>
                  {rashiName(r)}
                </AppText>
              </Card>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
