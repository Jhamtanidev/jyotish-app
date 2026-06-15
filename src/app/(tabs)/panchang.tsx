import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ScrollView, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { LanguagePicker } from "../../components/shared/LanguagePicker";
import { Badge } from "../../components/ui/Badge";
import { Card } from "../../components/ui/Card";
import { AppText } from "../../components/ui/Text";
import { Colors } from "../../constants/colors";
import { getNakshatraById } from "../../data/nakshatraData";
import { RASHIS } from "../../data/rashiData";
import { useLanguage } from "../../hooks/useLanguage";
import { FALLBACK_LOCATION, getCurrentLocation, type ResolvedLocation } from "../../utils/location";
import {
  formatDateEn,
  formatDateHi,
  formatTime12,
  formatTimeRange,
  getFullPanchang,
  toDevanagariNumeral,
} from "../../utils/vedic";

function ElementRow({
  icon,
  label,
  value,
  untilLabel,
  endTime,
  highlight,
  onPress,
}: {
  icon: string;
  label: string;
  value: string;
  untilLabel: string;
  endTime?: Date | null;
  highlight?: string;
  onPress?: () => void;
}) {
  const Wrapper = onPress ? TouchableOpacity : View;
  return (
    <Wrapper
      {...(onPress ? { activeOpacity: 0.7, onPress } : {})}
      style={{
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <AppText style={{ fontSize: 16, lineHeight: 22 }}>{icon}</AppText>
        <AppText variant="caption" muted style={{ flex: 1 }}>
          {label}
        </AppText>
        {endTime && (
          <AppText variant="caption" muted>
            {untilLabel} {formatTime12(endTime)}
          </AppText>
        )}
      </View>
      <AppText
        variant="body"
        weight="bold"
        color={highlight ?? Colors.text}
        style={{ marginLeft: 24, marginTop: 2 }}
      >
        {value}
      </AppText>
    </Wrapper>
  );
}

function TimeCell({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colors.surface,
        borderRadius: 12,
        padding: 12,
        alignItems: "center",
      }}
    >
      <AppText style={{ fontSize: 20, lineHeight: 26 }}>{icon}</AppText>
      <AppText variant="caption" muted style={{ marginTop: 2 }}>
        {label}
      </AppText>
      <AppText variant="bodySmall" weight="bold">
        {value}
      </AppText>
    </View>
  );
}

export default function PanchangScreen() {
  const { t, isEnglish } = useLanguage();
  const router = useRouter();

  const [date, setDate] = useState<Date>(() => new Date());
  const [location, setLocation] = useState<ResolvedLocation>(FALLBACK_LOCATION);

  useEffect(() => {
    let cancelled = false;
    getCurrentLocation().then((loc) => {
      if (!cancelled) setLocation(loc);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const panchang = useMemo(
    () => getFullPanchang(date, location.lat, location.lon),
    [date, location]
  );

  const moonNakDetail = getNakshatraById(panchang.nakshatra.current.index);
  const moonRashiData = RASHIS[panchang.moonRashi];
  const sunRashiData = RASHIS[panchang.sunRashi];

  const shiftDay = useCallback(
    (delta: number) => setDate((d) => new Date(d.getTime() + delta * 86400000)),
    []
  );
  const goToday = useCallback(() => setDate(new Date()), []);

  const untilLabel = isEnglish ? "until" : "तक";

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }} edges={["top"]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 16,
            paddingTop: 8,
            marginBottom: 6,
          }}
        >
          <AppText variant="h2" weight="bold">
            {t("panchang.title")}
          </AppText>
          <LanguagePicker />
        </View>

        {/* Date navigator */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 16,
            marginBottom: 14,
            gap: 10,
          }}
        >
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => shiftDay(-1)}
            style={{
              width: 38,
              height: 38,
              borderRadius: 19,
              backgroundColor: Colors.surface,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons name="chevron-back" size={20} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={goToday}
            style={{
              flex: 1,
              backgroundColor: "#FFF8EE",
              borderRadius: 12,
              paddingVertical: 10,
              alignItems: "center",
              borderWidth: 1,
              borderColor: Colors.border,
            }}
          >
            <AppText variant="bodySmall" weight="bold" center>
              {isEnglish ? formatDateEn(date) : formatDateHi(date)}
            </AppText>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => shiftDay(1)}
            style={{
              width: 38,
              height: 38,
              borderRadius: 19,
              backgroundColor: Colors.surface,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons name="chevron-forward" size={20} color={Colors.text} />
          </TouchableOpacity>
        </View>

        {/* Location indicator */}
        <View style={{ paddingHorizontal: 16, marginBottom: 10 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 4,
              alignSelf: "flex-start",
              backgroundColor: location.isDeviceLocation ? "#E8F5E9" : Colors.surface,
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: Colors.border,
            }}
          >
            <Ionicons
              name="location"
              size={12}
              color={location.isDeviceLocation ? Colors.success : Colors.textMuted}
            />
            <AppText variant="caption" muted>
              {isEnglish ? location.cityName : location.cityNameHi}
              {!location.isDeviceLocation && (isEnglish ? " (default)" : " (अनुमानित)")}
            </AppText>
          </View>
        </View>

        <View style={{ paddingHorizontal: 16 }}>
          {/* Samvat strip */}
          <View style={{ flexDirection: "row", gap: 8, marginBottom: 14 }}>
            <Badge label={`विक्रम संवत ${toDevanagariNumeral(panchang.vikramSamvat)}`} variant="primary" />
            <Badge label={`शक संवत ${toDevanagariNumeral(panchang.shakaSamvat)}`} variant="info" />
          </View>

          {/* Pancha-anga */}
          <Card style={{ marginBottom: 14 }}>
            <AppText variant="h4" weight="bold" style={{ marginBottom: 8 }}>
              📜 {isEnglish ? "Pancha-anga" : "पंच अंग"}
            </AppText>
            <ElementRow
              icon="🌗"
              label={t("panchang.tithi")}
              value={`${
                panchang.tithi.current.paksha === "shukla"
                  ? isEnglish ? "Shukla" : "शुक्ल"
                  : isEnglish ? "Krishna" : "कृष्ण"
              } ${isEnglish ? panchang.tithi.current.nameEn : panchang.tithi.current.name}`}
              untilLabel={untilLabel}
              endTime={panchang.tithi.endTime}
              highlight={Colors.primary}
            />
            <ElementRow
              icon="⭐"
              label={t("panchang.nakshatra")}
              value={`${isEnglish ? moonNakDetail.nameEn : moonNakDetail.nameHi} · पद ${panchang.nakshatra.current.pada}`}
              untilLabel={untilLabel}
              endTime={panchang.nakshatra.endTime}
            />
            <ElementRow
              icon="🧘"
              label={t("panchang.yoga")}
              value={isEnglish ? panchang.yoga.current.nameEn : panchang.yoga.current.name}
              untilLabel={untilLabel}
              endTime={panchang.yoga.endTime}
            />
            <ElementRow
              icon="🔧"
              label={t("panchang.karana")}
              value={isEnglish ? panchang.karana.current.nameEn : panchang.karana.current.name}
              untilLabel={untilLabel}
              endTime={panchang.karana.endTime}
            />
            <View style={{ marginBottom: -10 }}>
              <ElementRow
                icon="📅"
                label={t("panchang.var")}
                value={isEnglish ? panchang.varaEn : panchang.varaHi}
                untilLabel=""
              />
            </View>
          </Card>

          {/* Sun & Moon timings 2x2 */}
          <Card style={{ marginBottom: 14 }}>
            <AppText variant="h4" weight="bold" style={{ marginBottom: 10 }}>
              ☀️🌙 {isEnglish ? "Sun & Moon" : "सूर्य व चंद्र"}
            </AppText>
            <View style={{ flexDirection: "row", gap: 8, marginBottom: 8 }}>
              <TimeCell icon="🌅" label={t("panchang.sunrise")} value={formatTime12(panchang.sunrise)} />
              <TimeCell icon="🌇" label={t("panchang.sunset")} value={formatTime12(panchang.sunset)} />
            </View>
            <View style={{ flexDirection: "row", gap: 8 }}>
              <TimeCell icon="🌙" label={t("panchang.moonrise")} value={formatTime12(panchang.moonrise)} />
              <TimeCell
                icon="🌘"
                label={isEnglish ? "Moonset" : "चंद्रास्त"}
                value={formatTime12(panchang.moonset)}
              />
            </View>
          </Card>

          {/* Inauspicious */}
          <Card style={{ marginBottom: 14, borderLeftWidth: 4, borderLeftColor: Colors.danger }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 8 }}>
              <AppText variant="h4" weight="bold" color={Colors.danger}>
                ⚠️ {isEnglish ? "Inauspicious" : "अशुभ काल"}
              </AppText>
              <Badge label={isEnglish ? "AVOID" : "बचें"} variant="danger" />
            </View>
            <ElementRow icon="🐍" label={t("panchang.rahu_kaal")} value={formatTimeRange(panchang.rahuKaal)} untilLabel="" />
            <ElementRow icon="💀" label={isEnglish ? "Yamaganda" : "यमगण्ड"} value={formatTimeRange(panchang.yamaganda)} untilLabel="" />
            <View style={{ marginBottom: -10 }}>
              <ElementRow icon="🪐" label={isEnglish ? "Gulika Kaal" : "गुलिक काल"} value={formatTimeRange(panchang.gulika)} untilLabel="" />
            </View>
          </Card>

          {/* Auspicious */}
          <Card style={{ marginBottom: 14, borderLeftWidth: 4, borderLeftColor: Colors.success }}>
            <AppText variant="h4" weight="bold" color={Colors.success} style={{ marginBottom: 8 }}>
              ✅ {isEnglish ? "Auspicious Muhurta" : "शुभ मुहूर्त"}
            </AppText>
            <ElementRow
              icon="🌟"
              label={t("panchang.abhijit")}
              value={formatTimeRange(panchang.abhijitMuhurta)}
              untilLabel=""
            />
            <View style={{ marginBottom: -10 }}>
              <ElementRow
                icon="🕉️"
                label={t("panchang.brahma_muhurta")}
                value={formatTimeRange(panchang.brahmaMuhurta)}
                untilLabel=""
              />
            </View>
          </Card>

          {/* Rashis */}
          <AppText variant="h4" weight="bold" style={{ marginBottom: 10 }}>
            🌌 {isEnglish ? "Today's Rashis" : "आज की राशियां"}
          </AppText>
          <View style={{ flexDirection: "row", gap: 10, marginBottom: 14 }}>
            <Card
              variant="filled"
              style={{ flex: 1, alignItems: "center", padding: 14 }}
              onPress={() => router.push(`/rashi/${panchang.moonRashi}`)}
            >
              <AppText style={{ fontSize: 32, lineHeight: 40 }}>{moonRashiData.emoji}</AppText>
              <AppText variant="caption" muted>
                {isEnglish ? "Moon Sign" : "चंद्र राशि"}
              </AppText>
              <AppText variant="bodySmall" weight="bold">
                {isEnglish ? moonRashiData.nameEn : moonRashiData.nameHi}
              </AppText>
            </Card>
            <Card
              variant="filled"
              style={{ flex: 1, alignItems: "center", padding: 14 }}
              onPress={() => router.push(`/rashi/${panchang.sunRashi}`)}
            >
              <AppText style={{ fontSize: 32, lineHeight: 40 }}>{sunRashiData.emoji}</AppText>
              <AppText variant="caption" muted>
                {isEnglish ? "Sun Sign" : "सूर्य राशि"}
              </AppText>
              <AppText variant="bodySmall" weight="bold">
                {isEnglish ? sunRashiData.nameEn : sunRashiData.nameHi}
              </AppText>
            </Card>
          </View>

          {/* Nakshatra detail */}
          <Card>
            <AppText variant="h4" weight="bold" style={{ marginBottom: 6 }}>
              ✨ {isEnglish ? "Today's Nakshatra" : "आज का नक्षत्र"}
            </AppText>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <AppText variant="h3" weight="bold" color={Colors.primary}>
                {isEnglish ? moonNakDetail.nameEn : moonNakDetail.nameHi}
              </AppText>
              <Badge label={`पद ${panchang.nakshatra.current.pada}`} variant="info" />
            </View>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
              <Badge
                label={`${isEnglish ? "Lord" : "स्वामी"}: ${isEnglish ? moonNakDetail.lordEn : moonNakDetail.lordHi}`}
                variant="primary"
              />
              <Badge label={`${isEnglish ? "Deity" : "देवता"}: ${moonNakDetail.deity}`} variant="info" />
              <Badge label={`${isEnglish ? "Gana" : "गण"}: ${moonNakDetail.ganaHi}`} variant="success" />
            </View>
            <AppText variant="body" color={Colors.textSecondary}>
              {isEnglish ? moonNakDetail.natureEn : moonNakDetail.natureHi}
            </AppText>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
