import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  ScrollView,
  Share,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { LanguagePicker } from "../../components/shared/LanguagePicker";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { AppText } from "../../components/ui/Text";
import { Colors } from "../../constants/colors";
import { RASHIS, type RashiData } from "../../data/rashiData";
import { useLanguage } from "../../hooks/useLanguage";
import { useUserStore } from "../../store/userStore";
import { RASHIS as RASHI_KEYS } from "../../utils/kundli";
import {
  getDailyRashifal,
  getMonthlyRashifal,
  getWeeklyRashifal,
  type Rashifal,
} from "../../utils/rashifalEngine";

type Period = "daily" | "weekly" | "monthly";

const RATING_COLORS = {
  love: "#D4537E",
  career: "#2471A3",
  health: "#2D7A3A",
  finance: "#E67E22",
} as const;

const ELEMENT_BADGE: Record<RashiData["element"], "danger" | "success" | "info" | "primary"> = {
  fire: "danger",
  earth: "success",
  air: "info",
  water: "primary",
};

function RashiCircle({
  rashi,
  selected,
  label,
  onPress,
}: {
  rashi: RashiData;
  selected: boolean;
  label: string;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(selected ? 1.08 : 1)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: selected ? 1.08 : 1,
      friction: 5,
      useNativeDriver: true,
    }).start();
  }, [selected, scale]);

  return (
    <TouchableOpacity activeOpacity={0.7} onPress={onPress}>
      <Animated.View style={{ alignItems: "center", width: 68, transform: [{ scale }] }}>
        <View
          style={{
            width: 56,
            height: 56,
            borderRadius: 28,
            backgroundColor: selected ? "#FFF0E6" : Colors.surfaceElevated,
            borderWidth: selected ? 2.5 : 1,
            borderColor: selected ? Colors.primary : Colors.border,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AppText style={{ fontSize: 26, lineHeight: 34 }}>{rashi.emoji}</AppText>
        </View>
        <AppText
          variant="caption"
          weight={selected ? "bold" : "regular"}
          color={selected ? Colors.primary : Colors.textSecondary}
          center
          style={{ marginTop: 4 }}
          numberOfLines={1}
        >
          {label}
        </AppText>
      </Animated.View>
    </TouchableOpacity>
  );
}

function RatingBar({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 10 }}>
      <AppText variant="bodySmall" weight="medium" style={{ width: 76 }}>
        {label}
      </AppText>
      <View style={{ flex: 1, flexDirection: "row", gap: 4 }}>
        {[1, 2, 3, 4, 5].map((i) => (
          <View
            key={i}
            style={{
              flex: 1,
              height: 8,
              borderRadius: 4,
              backgroundColor: i <= value ? color : Colors.border,
            }}
          />
        ))}
      </View>
      <AppText variant="caption" weight="bold" color={color} style={{ width: 32, textAlign: "right" }}>
        {value}/5
      </AppText>
    </View>
  );
}

function ContentCard({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {
  return (
    <Card style={{ marginBottom: 12 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 6 }}>
        <AppText style={{ fontSize: 18, lineHeight: 24 }}>{icon}</AppText>
        <AppText variant="h4" weight="bold">
          {title}
        </AppText>
      </View>
      <AppText variant="body" color={Colors.textSecondary}>
        {text}
      </AppText>
    </Card>
  );
}

export default function RashifalScreen() {
  const { t, isEnglish } = useLanguage();
  const router = useRouter();
  const params = useLocalSearchParams<{ rashi?: string }>();
  const profile = useUserStore((s) => s.profile);

  const profileRashiId = profile?.zodiacSign
    ? Math.max(0, RASHI_KEYS.indexOf(profile.zodiacSign as (typeof RASHI_KEYS)[number]))
    : 0;

  const [selectedId, setSelectedId] = useState(profileRashiId);
  const [period, setPeriod] = useState<Period>("daily");
  const selectorRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (params.rashi !== undefined) {
      const id = Number(params.rashi);
      if (!Number.isNaN(id) && id >= 0 && id < 12) {
        setSelectedId(id);
        selectorRef.current?.scrollTo({ x: Math.max(0, id * 76 - 120), animated: true });
      }
    }
  }, [params.rashi]);

  const rashi = RASHIS[selectedId];
  const pickLang = (obj: { hi: string; en: string }) => (isEnglish ? obj.en : obj.hi);
  const rashiName = isEnglish ? rashi.nameEn : rashi.nameHi;

  const rashifal: Rashifal = useMemo(() => {
    const today = new Date();
    if (period === "weekly") return getWeeklyRashifal(today, selectedId);
    if (period === "monthly") return getMonthlyRashifal(today, selectedId);
    return getDailyRashifal(today, selectedId);
  }, [period, selectedId]);

  const onShare = async () => {
    const message = [
      `${rashi.emoji} ${rashiName} — ${t(`rashifal.${period}`)} ${t("rashifal.title")}`,
      "",
      pickLang(rashifal.general),
      "",
      `❤️ ${t("rashifal.love")}: ${pickLang(rashifal.love)}`,
      `💼 ${t("rashifal.career")}: ${pickLang(rashifal.career)}`,
      `💰 ${t("rashifal.finance")}: ${pickLang(rashifal.finance)}`,
      "",
      `${t("rashifal.lucky_number")}: ${rashifal.luckyNumber} | ${t("rashifal.lucky_color")}: ${isEnglish ? rashifal.luckyColor.en : rashifal.luckyColor.hi}`,
      `📿 ${t("rashifal.remedy")}: ${pickLang(rashifal.remedy)}`,
      "",
      `— ${t("app.name")}`,
    ].join("\n");
    try {
      await Share.share({ message });
    } catch {
      // user dismissed share sheet
    }
  };

  const periods: Period[] = ["daily", "weekly", "monthly"];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }} edges={["top"]}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 16,
            paddingTop: 8,
            marginBottom: 12,
          }}
        >
          <AppText variant="h2" weight="bold">
            {t("rashifal.title")}
          </AppText>
          <LanguagePicker />
        </View>

        {/* Rashi selector */}
        <ScrollView
          ref={selectorRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 12, gap: 8, paddingVertical: 4 }}
        >
          {RASHIS.map((r) => (
            <RashiCircle
              key={r.id}
              rashi={r}
              label={isEnglish ? r.nameEn : r.nameHi}
              selected={r.id === selectedId}
              onPress={() => setSelectedId(r.id)}
            />
          ))}
        </ScrollView>

        {/* Period tabs */}
        <View
          style={{
            flexDirection: "row",
            marginHorizontal: 16,
            marginTop: 12,
            marginBottom: 16,
            backgroundColor: Colors.surface,
            borderRadius: 12,
            padding: 4,
          }}
        >
          {periods.map((p) => (
            <TouchableOpacity
              key={p}
              activeOpacity={0.8}
              onPress={() => setPeriod(p)}
              style={{
                flex: 1,
                paddingVertical: 8,
                borderRadius: 9,
                alignItems: "center",
                backgroundColor: period === p ? Colors.primary : "transparent",
              }}
            >
              <AppText
                variant="bodySmall"
                weight="medium"
                color={period === p ? Colors.white : Colors.textSecondary}
              >
                {t(`rashifal.${p}`)}
              </AppText>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ paddingHorizontal: 16 }}>
          {/* Summary card */}
          <Card
            variant="elevated"
            style={{ marginBottom: 16 }}
            onPress={() => router.push(`/rashi/${rashi.id}`)}
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
              <AppText style={{ fontSize: 48, lineHeight: 58 }}>{rashi.emoji}</AppText>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  <AppText variant="h3" weight="bold">
                    {rashiName}
                  </AppText>
                  <AppText variant="h4" color={Colors.primary}>
                    {rashi.symbol}
                  </AppText>
                </View>
                <AppText variant="caption" muted style={{ marginBottom: 6 }}>
                  {rashi.dates} · {isEnglish ? rashi.lordEn : rashi.lordHi}
                </AppText>
                <Badge
                  label={isEnglish ? rashi.element.toUpperCase() : rashi.elementHi}
                  variant={ELEMENT_BADGE[rashi.element]}
                  dot
                />
              </View>
            </View>
          </Card>

          {/* Ratings */}
          <Card style={{ marginBottom: 16 }}>
            <RatingBar label={t("rashifal.love")} value={rashifal.rating.love} color={RATING_COLORS.love} />
            <RatingBar label={t("rashifal.career")} value={rashifal.rating.career} color={RATING_COLORS.career} />
            <RatingBar label={t("rashifal.health")} value={rashifal.rating.health} color={RATING_COLORS.health} />
            <View style={{ marginBottom: -10 }}>
              <RatingBar label={t("rashifal.finance")} value={rashifal.rating.finance} color={RATING_COLORS.finance} />
            </View>
          </Card>

          {/* Lucky row */}
          <View style={{ flexDirection: "row", gap: 10, marginBottom: 16 }}>
            <Card variant="filled" padding={12} style={{ flex: 1, alignItems: "center" }}>
              <AppText variant="caption" muted center>
                {t("rashifal.lucky_number")}
              </AppText>
              <AppText variant="h2" weight="bold" color={Colors.primary} center>
                {rashifal.luckyNumber}
              </AppText>
            </Card>
            <Card variant="filled" padding={12} style={{ flex: 1, alignItems: "center" }}>
              <AppText variant="caption" muted center>
                {t("rashifal.lucky_color")}
              </AppText>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginTop: 6 }}>
                <View
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 7,
                    borderWidth: 1,
                    borderColor: Colors.border,
                    backgroundColor: colorSwatch(rashifal.luckyColor.en),
                  }}
                />
                <AppText variant="bodySmall" weight="medium" numberOfLines={1}>
                  {isEnglish ? rashifal.luckyColor.en : rashifal.luckyColor.hi}
                </AppText>
              </View>
            </Card>
            <Card variant="filled" padding={12} style={{ flex: 1, alignItems: "center" }}>
              <AppText variant="caption" muted center>
                {t("rashifal.lucky_time")}
              </AppText>
              <AppText variant="bodySmall" weight="medium" center style={{ marginTop: 8 }}>
                {isEnglish ? rashifal.luckyTime.en : rashifal.luckyTime.hi}
              </AppText>
            </Card>
          </View>

          {/* Content sections */}
          <ContentCard icon="📿" title={t("home.your_rashifal")} text={pickLang(rashifal.general)} />
          <ContentCard icon="❤️" title={t("rashifal.love")} text={pickLang(rashifal.love)} />
          <ContentCard icon="💼" title={t("rashifal.career")} text={pickLang(rashifal.career)} />
          <ContentCard icon="🩺" title={t("rashifal.health")} text={pickLang(rashifal.health)} />
          <ContentCard icon="💰" title={t("rashifal.finance")} text={pickLang(rashifal.finance)} />

          {/* Remedy */}
          <View
            style={{
              backgroundColor: "#FFF8EE",
              borderLeftWidth: 4,
              borderLeftColor: Colors.primary,
              borderRadius: 12,
              padding: 16,
              marginBottom: 20,
            }}
          >
            <AppText variant="h4" weight="bold" color={Colors.primaryDark} style={{ marginBottom: 4 }}>
              🪔 {t("rashifal.remedy")}
            </AppText>
            <AppText variant="body" color={Colors.textSecondary}>
              {pickLang(rashifal.remedy)}
            </AppText>
          </View>

          <Button label={t("common.share")} fullWidth onPress={onShare} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function colorSwatch(en: string): string {
  const map: Record<string, string> = {
    Red: "#E03131",
    Orange: "#F76707",
    Saffron: "#FF9933",
    White: "#FFFFFF",
    Green: "#2F9E44",
    Pink: "#F06595",
    Yellow: "#FCC419",
    "Light Blue": "#74C0FC",
    Blue: "#1971C2",
    "Dark Blue": "#1864AB",
    Black: "#212529",
    Brown: "#8D6E63",
    Maroon: "#A61E4D",
    Crimson: "#C92A2A",
    Gold: "#F2B705",
    Silver: "#CED4DA",
    Purple: "#9C36B5",
    "Sea Green": "#20C997",
  };
  return map[en] ?? Colors.primary;
}
