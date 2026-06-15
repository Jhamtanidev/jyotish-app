import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { Alert, ScrollView, Share, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  NorthIndianChart,
  type ChartHouseInput,
} from "../../components/kundli/NorthIndianChart";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { AppText } from "../../components/ui/Text";
import { Colors } from "../../constants/colors";
import { findCity, DEFAULT_CITY } from "../../data/cities";
import { NAKSHATRAS as NAK_DATA } from "../../data/nakshatraData";
import { RASHIS } from "../../data/rashiData";
import { useLanguage } from "../../hooks/useLanguage";
import { useKundliStore } from "../../store/kundliStore";
import { useUserStore } from "../../store/userStore";
import {
  RASHIS as RASHI_KEYS,
} from "../../utils/kundli";
import { generateKundliPdf } from "../../utils/kundliPdf";
import { parseBirthDateIST, sanitizeName, tryOrFallback } from "../../utils/validation";
import {
  getBirthChart,
  PLANET_NAMES,
  type BirthChart,
} from "../../utils/vedic";

function formatYears(years: number): string {
  if (years <= 0) return "—";
  const y = Math.floor(years);
  const months = Math.round((years - y) * 12);
  if (y === 0) return `${months}m`;
  return `${y}y ${months}m`;
}

function formatShortDate(d: Date, isEnglish: boolean): string {
  return d.toLocaleDateString(isEnglish ? "en-IN" : "hi-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function KundliResultScreen() {
  const { t, isEnglish } = useLanguage();
  const router = useRouter();
  const params = useLocalSearchParams<{
    name?: string;
    dob?: string;
    tob?: string;
    placeName?: string;
    placeLabel?: string;
    lat?: string;
    lon?: string;
    savedId?: string;
  }>();

  const getSavedById = useKundliStore((s) => s.getById);
  const isLoadedKundlis = useKundliStore((s) => s.isLoaded);
  const loadAllKundlis = useKundliStore((s) => s.loadAll);
  const addKundli = useKundliStore((s) => s.add);
  const setProfile = useUserStore((s) => s.setProfile);
  const profile = useUserStore((s) => s.profile);

  useEffect(() => {
    if (!isLoadedKundlis) loadAllKundlis();
  }, [isLoadedKundlis, loadAllKundlis]);

  const resolved = useMemo(() => {
    if (params.savedId) {
      const k = getSavedById(String(params.savedId));
      if (!k) return null;
      return {
        name: k.name,
        dob: k.dob,
        tob: k.tob,
        cityName: k.pob,
        lat: k.lat,
        lon: k.lon,
        savedId: k.id,
      };
    }
    const lat = Number(params.lat);
    const lon = Number(params.lon);
    const fallback = findCity(String(params.placeName ?? "")) ?? DEFAULT_CITY;
    return {
      name: String(params.name ?? ""),
      dob: String(params.dob ?? "2000-01-01"),
      tob: String(params.tob ?? "12:00"),
      cityName: String(params.placeLabel ?? params.placeName ?? fallback.name),
      lat: Number.isFinite(lat) ? lat : fallback.lat,
      lon: Number.isFinite(lon) ? lon : fallback.lon,
      savedId: undefined as string | undefined,
    };
  }, [params, getSavedById]);

  const [saved, setSaved] = useState<boolean>(false);
  const [pdfBusy, setPdfBusy] = useState(false);

  const chart: BirthChart | null = useMemo(() => {
    if (!resolved) return null;
    const date = parseBirthDateIST(resolved.dob, resolved.tob);
    if (!date) return null;
    return tryOrFallback<BirthChart | null>(
      () => getBirthChart(date, resolved.lat, resolved.lon),
      null,
      "getBirthChart"
    );
  }, [resolved]);

  // Auto-save on first generation (not when opening from saved)
  useEffect(() => {
    if (!chart || !resolved || resolved.savedId || saved) return;
    addKundli({
      name: sanitizeName(resolved.name),
      dob: resolved.dob,
      tob: resolved.tob,
      pob: resolved.cityName,
      lat: resolved.lat,
      lon: resolved.lon,
      lagnaRashi: chart.lagnaRashi,
      moonRashi: chart.moonRashi,
      sunRashi: chart.sunRashi,
      moonNakshatra: chart.moonNakshatra.index,
      moonNakshatraPada: chart.moonNakshatra.pada,
    });
    // also set as active user profile
    setProfile({
      name: sanitizeName(resolved.name),
      dob: resolved.dob,
      tob: resolved.tob,
      pob: resolved.cityName,
      zodiacSign: RASHI_KEYS[chart.moonRashi],
      isPremium: profile?.isPremium ?? false,
    });
    setSaved(true);
  }, [chart, resolved, saved, addKundli, setProfile, profile?.isPremium]);

  if (!resolved || !chart) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }} edges={["top"]}>
        <View style={{ padding: 24, alignItems: "center" }}>
          <AppText variant="h3" muted>
            {isEnglish ? "Kundli not found" : "कुंडली नहीं मिली"}
          </AppText>
          <View style={{ height: 14 }} />
          <Button label={t("common.back")} onPress={() => router.back()} />
        </View>
      </SafeAreaView>
    );
  }

  const housesForChart: ChartHouseInput[] = chart.houses.map((h) => ({
    houseNumber: h.houseNumber,
    rashiNumber: h.rashiNumber,
    planets: h.planets.map((p) => ({ planet: p.planet, retrograde: p.retrograde })),
  }));

  const lagnaRashi = RASHIS[chart.lagnaRashi];
  const moonRashi = RASHIS[chart.moonRashi];
  const sunRashi = RASHIS[chart.sunRashi];
  const nakDetail = NAK_DATA[chart.moonNakshatra.index];
  const mahadashaPlanet = PLANET_NAMES[chart.mahadasha.lord];

  const onShare = async () => {
    const txt = [
      `${sanitizeName(resolved.name)} — ${isEnglish ? "Birth Chart" : "जन्म कुंडली"}`,
      `🎂 ${resolved.dob} ${resolved.tob} · 📍 ${resolved.cityName}`,
      "",
      `🌅 ${isEnglish ? "Lagna" : "लग्न"}: ${isEnglish ? lagnaRashi.nameEn : lagnaRashi.nameHi}`,
      `🌙 ${isEnglish ? "Chandra" : "चंद्र"}: ${isEnglish ? moonRashi.nameEn : moonRashi.nameHi}`,
      `☀️ ${isEnglish ? "Surya" : "सूर्य"}: ${isEnglish ? sunRashi.nameEn : sunRashi.nameHi}`,
      `⭐ ${isEnglish ? "Nakshatra" : "नक्षत्र"}: ${isEnglish ? nakDetail.nameEn : nakDetail.nameHi} (पद ${chart.moonNakshatra.pada})`,
      `🕉️ ${isEnglish ? "Mahadasha" : "महादशा"}: ${isEnglish ? mahadashaPlanet.en : mahadashaPlanet.hi}`,
      "",
      `— ${t("app.name")}`,
    ].join("\n");
    try {
      await Share.share({ message: txt });
    } catch {
      // dismissed
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }} edges={["top"]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            paddingHorizontal: 16,
            paddingTop: 8,
            marginBottom: 12,
          }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            activeOpacity={0.7}
            style={{
              width: 38,
              height: 38,
              borderRadius: 19,
              backgroundColor: Colors.surface,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons name="arrow-back" size={20} color={Colors.text} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <AppText variant="h3" weight="bold" numberOfLines={1}>
              {sanitizeName(resolved.name) || (isEnglish ? "Birth Chart" : "जन्म कुंडली")}
            </AppText>
            <AppText variant="caption" muted numberOfLines={1}>
              🎂 {resolved.dob} {resolved.tob} · 📍 {resolved.cityName}
            </AppText>
          </View>
        </View>

        {/* Chart */}
        <View style={{ paddingHorizontal: 16, marginBottom: 14 }}>
          <NorthIndianChart houses={housesForChart} showHindi={!isEnglish} />
        </View>

        <View style={{ paddingHorizontal: 16 }}>
          {/* Three pillars */}
          <View style={{ flexDirection: "row", gap: 10, marginBottom: 14 }}>
            <Card
              variant="filled"
              style={{ flex: 1, alignItems: "center", padding: 12 }}
              onPress={() => router.push(`/rashi/${chart.lagnaRashi}`)}
            >
              <AppText style={{ fontSize: 26, lineHeight: 34 }}>🌅</AppText>
              <AppText variant="caption" muted>
                {isEnglish ? "Lagna" : "लग्न"}
              </AppText>
              <AppText variant="bodySmall" weight="bold" numberOfLines={1}>
                {isEnglish ? lagnaRashi.nameEn : lagnaRashi.nameHi}
              </AppText>
            </Card>
            <Card
              variant="filled"
              style={{ flex: 1, alignItems: "center", padding: 12 }}
              onPress={() => router.push(`/rashi/${chart.moonRashi}`)}
            >
              <AppText style={{ fontSize: 26, lineHeight: 34 }}>{moonRashi.emoji}</AppText>
              <AppText variant="caption" muted>
                {isEnglish ? "Chandra" : "चंद्र राशि"}
              </AppText>
              <AppText variant="bodySmall" weight="bold" numberOfLines={1}>
                {isEnglish ? moonRashi.nameEn : moonRashi.nameHi}
              </AppText>
            </Card>
            <Card
              variant="filled"
              style={{ flex: 1, alignItems: "center", padding: 12 }}
              onPress={() => router.push(`/rashi/${chart.sunRashi}`)}
            >
              <AppText style={{ fontSize: 26, lineHeight: 34 }}>☀️</AppText>
              <AppText variant="caption" muted>
                {isEnglish ? "Surya" : "सूर्य राशि"}
              </AppText>
              <AppText variant="bodySmall" weight="bold" numberOfLines={1}>
                {isEnglish ? sunRashi.nameEn : sunRashi.nameHi}
              </AppText>
            </Card>
          </View>

          {/* Nakshatra card */}
          <Card style={{ marginBottom: 14 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <AppText variant="caption" muted>
                {isEnglish ? "Janma Nakshatra" : "जन्म नक्षत्र"}
              </AppText>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <AppText variant="h3" weight="bold" color={Colors.primary}>
                {isEnglish ? nakDetail.nameEn : nakDetail.nameHi}
              </AppText>
              <Badge label={`पद ${chart.moonNakshatra.pada}`} variant="info" />
            </View>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
              <Badge
                label={`${isEnglish ? "Lord" : "स्वामी"}: ${isEnglish ? nakDetail.lordEn : nakDetail.lordHi}`}
                variant="primary"
              />
              <Badge label={`${isEnglish ? "Deity" : "देवता"}: ${nakDetail.deity}`} variant="muted" />
            </View>
          </Card>

          {/* Mahadasha */}
          <Card
            style={{
              marginBottom: 14,
              backgroundColor: "#FFF8EE",
              borderLeftWidth: 4,
              borderLeftColor: Colors.primary,
            }}
          >
            <AppText variant="h4" weight="bold" color={Colors.primaryDark} style={{ marginBottom: 6 }}>
              🕉️ {isEnglish ? "Current Mahadasha (Vimshottari)" : "वर्तमान महादशा (विंशोत्तरी)"}
            </AppText>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 6 }}>
              <AppText variant="h2" weight="bold">
                {isEnglish ? mahadashaPlanet.en : mahadashaPlanet.hi}
              </AppText>
              <Badge label={`${chart.mahadasha.totalYears} ${isEnglish ? "yrs" : "वर्ष"}`} variant="primary" />
            </View>
            <AppText variant="bodySmall" color={Colors.textSecondary}>
              {isEnglish ? "Started" : "प्रारंभ"}: {formatShortDate(chart.mahadasha.start, isEnglish)}
            </AppText>
            <AppText variant="bodySmall" color={Colors.textSecondary}>
              {isEnglish ? "Ends" : "समाप्ति"}: {formatShortDate(chart.mahadasha.end, isEnglish)}
            </AppText>
            <AppText variant="caption" muted style={{ marginTop: 4 }}>
              ⏳ {isEnglish ? "Remaining" : "शेष"}: {formatYears(chart.mahadasha.remainingYears)}
            </AppText>
          </Card>

          {/* Planets table */}
          <AppText variant="h4" weight="bold" style={{ marginBottom: 10 }}>
            ✨ {t("kundli.planets")}
          </AppText>
          <Card style={{ marginBottom: 14, padding: 0 }}>
            <View
              style={{
                flexDirection: "row",
                paddingVertical: 8,
                paddingHorizontal: 12,
                borderBottomWidth: 1,
                borderBottomColor: Colors.border,
                backgroundColor: Colors.surface,
              }}
            >
              <AppText variant="caption" weight="bold" style={{ width: 70 }}>
                {isEnglish ? "Planet" : "ग्रह"}
              </AppText>
              <AppText variant="caption" weight="bold" style={{ width: 75 }}>
                {isEnglish ? "Rashi" : "राशि"}
              </AppText>
              <AppText variant="caption" weight="bold" style={{ width: 50 }}>
                {t("kundli.degree")}
              </AppText>
              <AppText variant="caption" weight="bold" style={{ width: 40 }}>
                {t("kundli.house")}
              </AppText>
              <AppText variant="caption" weight="bold" style={{ flex: 1 }}>
                {isEnglish ? "Nakshatra" : "नक्षत्र"}
              </AppText>
            </View>
            {chart.planets.map((p) => {
              const h = ((p.rashi - chart.lagnaRashi + 12) % 12) + 1;
              return (
                <View
                  key={p.planet}
                  style={{
                    flexDirection: "row",
                    paddingVertical: 8,
                    paddingHorizontal: 12,
                    borderBottomWidth: 1,
                    borderBottomColor: Colors.border,
                  }}
                >
                  <AppText variant="bodySmall" weight="medium" style={{ width: 70 }}>
                    {isEnglish ? PLANET_NAMES[p.planet].en : PLANET_NAMES[p.planet].hi}
                    {p.isRetrograde && (
                      <AppText variant="caption" color={Colors.danger}>
                        {" "}
                        {isEnglish ? "(R)" : "(वक्री)"}
                      </AppText>
                    )}
                  </AppText>
                  <AppText variant="bodySmall" style={{ width: 75 }}>
                    {isEnglish ? RASHIS[p.rashi].nameEn : RASHIS[p.rashi].nameHi}
                  </AppText>
                  <AppText variant="bodySmall" muted style={{ width: 50 }}>
                    {p.rashiDegree.toFixed(1)}°
                  </AppText>
                  <AppText variant="bodySmall" weight="medium" style={{ width: 40 }}>
                    {h}
                  </AppText>
                  <AppText variant="caption" muted style={{ flex: 1 }} numberOfLines={1}>
                    {isEnglish ? NAK_DATA[p.nakshatra].nameEn : NAK_DATA[p.nakshatra].nameHi}
                  </AppText>
                </View>
              );
            })}
          </Card>

          {/* Actions */}
          <View style={{ flexDirection: "row", gap: 10, marginBottom: 10 }}>
            <Button
              label={`📄 ${t("kundli.download")}`}
              variant="outline"
              loading={pdfBusy}
              onPress={async () => {
                if (!chart || !resolved) return;
                setPdfBusy(true);
                const res = await generateKundliPdf(
                  chart,
                  {
                    name: sanitizeName(resolved.name) || (isEnglish ? "Subject" : "जातक"),
                    dob: resolved.dob,
                    tob: resolved.tob,
                    place: resolved.cityName,
                  },
                  isEnglish ? "en" : "hi"
                );
                setPdfBusy(false);
                if (!res.ok) {
                  Alert.alert(
                    isEnglish ? "PDF failed" : "PDF विफल",
                    isEnglish
                      ? "Could not generate the PDF. Please try again."
                      : "PDF नहीं बन सकी। कृपया पुनः प्रयास करें।"
                  );
                } else if (!res.shared) {
                  Alert.alert(
                    isEnglish ? "PDF saved" : "PDF सहेजी गई",
                    isEnglish
                      ? `Saved at:\n${res.uri}`
                      : `यहाँ सहेजी गई:\n${res.uri}`
                  );
                }
              }}
              style={{ flex: 1 }}
            />
            <Button label={`🔗 ${t("common.share")}`} onPress={onShare} style={{ flex: 1 }} />
          </View>
          <Button
            label={`💑 ${t("kundli.match")}`}
            variant="ghost"
            fullWidth
            onPress={() => router.push("/match")}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
