import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { ScrollView, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { AppText } from "../../components/ui/Text";
import { Colors } from "../../constants/colors";
import { getRashiById, RASHIS, type RashiData } from "../../data/rashiData";
import { useLanguage } from "../../hooks/useLanguage";

const ELEMENT_BADGE: Record<RashiData["element"], "danger" | "success" | "info" | "primary"> = {
  fire: "danger",
  earth: "success",
  air: "info",
  water: "primary",
};

const ELEMENT_EN: Record<RashiData["element"], string> = {
  fire: "Fire",
  earth: "Earth",
  air: "Air",
  water: "Water",
};

function InfoCell({ label, value }: { label: string; value: string }) {
  return (
    <Card variant="filled" padding={12} style={{ width: "48.5%" }}>
      <AppText variant="caption" muted style={{ marginBottom: 2 }}>
        {label}
      </AppText>
      <AppText variant="bodySmall" weight="bold" numberOfLines={1}>
        {value}
      </AppText>
    </Card>
  );
}

function SectionCard({ icon, title, text }: { icon: string; title: string; text: string }) {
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

function RashiChip({ id, onPress, isEnglish }: { id: number; onPress: () => void; isEnglish: boolean }) {
  const r = RASHIS[id];
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 6,
      }}
    >
      <AppText style={{ fontSize: 16, lineHeight: 22 }}>{r.emoji}</AppText>
      <AppText variant="bodySmall" weight="medium">
        {isEnglish ? r.nameEn : r.nameHi}
      </AppText>
    </TouchableOpacity>
  );
}

export default function RashiDetailScreen() {
  const { t, isEnglish } = useLanguage();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const rashi = getRashiById(Number(id) || 0);

  const name = isEnglish ? rashi.nameEn : rashi.nameHi;
  const altName = isEnglish ? rashi.nameHi : rashi.nameEn;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }} edges={["top"]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        {/* Back button */}
        <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
          <TouchableOpacity
            onPress={() => router.back()}
            activeOpacity={0.7}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: Colors.surface,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons name="arrow-back" size={22} color={Colors.text} />
          </TouchableOpacity>
        </View>

        {/* Hero */}
        <View style={{ alignItems: "center", paddingVertical: 16 }}>
          <AppText style={{ fontSize: 72, lineHeight: 86 }}>{rashi.emoji}</AppText>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginTop: 6 }}>
            <AppText variant="h1" weight="bold">
              {name}
            </AppText>
            <AppText variant="h2" color={Colors.primary}>
              {rashi.symbol}
            </AppText>
          </View>
          <AppText variant="body" muted>
            {altName} · {rashi.dates}
          </AppText>
          <View style={{ flexDirection: "row", gap: 8, marginTop: 10 }}>
            <Badge
              label={isEnglish ? ELEMENT_EN[rashi.element] : rashi.elementHi}
              variant={ELEMENT_BADGE[rashi.element]}
              dot
            />
            <Badge label={rashi.quality} variant="muted" />
          </View>
        </View>

        <View style={{ paddingHorizontal: 16 }}>
          {/* Info grid */}
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 10,
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <InfoCell
              label={isEnglish ? "Lord" : "स्वामी ग्रह"}
              value={isEnglish ? rashi.lordEn : rashi.lordHi}
            />
            <InfoCell
              label={isEnglish ? "Element" : "तत्व"}
              value={isEnglish ? ELEMENT_EN[rashi.element] : rashi.elementHi}
            />
            <InfoCell
              label={isEnglish ? "Lucky Day" : "शुभ दिन"}
              value={isEnglish ? rashi.luckyDayEn : rashi.luckyDayHi}
            />
            <InfoCell
              label={isEnglish ? "Lucky Gem" : "शुभ रत्न"}
              value={isEnglish ? rashi.luckyGemEn : rashi.luckyGemHi}
            />
            <InfoCell
              label={isEnglish ? "Lucky Numbers" : "शुभ अंक"}
              value={rashi.luckyNumbers.join(", ")}
            />
            <InfoCell label={isEnglish ? "Body Part" : "शरीर अंग"} value={rashi.bodyPart} />
          </View>

          {/* Personality */}
          <SectionCard
            icon="✨"
            title={isEnglish ? "Personality" : "स्वभाव"}
            text={isEnglish ? rashi.personalityEn : rashi.personalityHi}
          />

          {/* Strengths / Weaknesses */}
          <Card style={{ marginBottom: 12 }}>
            <AppText variant="h4" weight="bold" style={{ marginBottom: 8 }}>
              💪 {isEnglish ? "Strengths" : "शक्तियां"}
            </AppText>
            {(isEnglish ? rashi.strengthsEn : rashi.strengthsHi).map((s, i) => (
              <View key={i} style={{ flexDirection: "row", gap: 8, marginBottom: 6 }}>
                <Ionicons name="checkmark-circle" size={18} color={Colors.success} />
                <AppText variant="body" color={Colors.textSecondary} style={{ flex: 1 }}>
                  {s}
                </AppText>
              </View>
            ))}
          </Card>

          <Card style={{ marginBottom: 12 }}>
            <AppText variant="h4" weight="bold" style={{ marginBottom: 8 }}>
              ⚠️ {isEnglish ? "Weaknesses" : "कमज़ोरियां"}
            </AppText>
            {(isEnglish ? rashi.weaknessesEn : rashi.weaknessesHi).map((w, i) => (
              <View key={i} style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <View
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: Colors.warning,
                    marginLeft: 5,
                  }}
                />
                <AppText variant="body" color={Colors.textSecondary} style={{ flex: 1 }}>
                  {w}
                </AppText>
              </View>
            ))}
          </Card>

          <SectionCard
            icon="💼"
            title={t("rashifal.career")}
            text={isEnglish ? rashi.careerEn : rashi.careerHi}
          />
          <SectionCard
            icon="❤️"
            title={t("rashifal.love")}
            text={isEnglish ? rashi.loveEn : rashi.loveHi}
          />
          <SectionCard
            icon="🩺"
            title={t("rashifal.health")}
            text={isEnglish ? rashi.healthEn : rashi.healthHi}
          />

          {/* Compatibility */}
          <Card style={{ marginBottom: 12 }}>
            <AppText variant="h4" weight="bold" style={{ marginBottom: 10 }}>
              🤝 {isEnglish ? "Most Compatible" : "सबसे अनुकूल"}
            </AppText>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
              {rashi.compatible.map((cid) => (
                <RashiChip
                  key={cid}
                  id={cid}
                  isEnglish={isEnglish}
                  onPress={() => router.push(`/rashi/${cid}`)}
                />
              ))}
            </View>
            <AppText variant="h4" weight="bold" style={{ marginBottom: 10 }}>
              🌗 {isEnglish ? "Less Compatible" : "कम अनुकूल"}
            </AppText>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {rashi.incompatible.map((cid) => (
                <RashiChip
                  key={cid}
                  id={cid}
                  isEnglish={isEnglish}
                  onPress={() => router.push(`/rashi/${cid}`)}
                />
              ))}
            </View>
          </Card>

          {/* Mantra */}
          <View
            style={{
              backgroundColor: "#FFF8EE",
              borderWidth: 1,
              borderColor: "#F0DCC8",
              borderRadius: 16,
              padding: 20,
              alignItems: "center",
              marginBottom: 20,
            }}
          >
            <AppText style={{ fontSize: 32, lineHeight: 42 }} color={Colors.primary}>
              ॐ
            </AppText>
            <AppText variant="caption" muted style={{ marginBottom: 6 }}>
              {isEnglish ? "Beej Mantra" : "बीज मंत्र"}
            </AppText>
            <AppText variant="h4" weight="medium" center color={Colors.primaryDark}>
              {rashi.mantraHi}
            </AppText>
          </View>

          <Button
            label={isEnglish ? "See Today's Rashifal" : "आज का राशिफल देखें"}
            fullWidth
            size="lg"
            onPress={() =>
              router.push({
                pathname: "/(tabs)/rashifal",
                params: { rashi: String(rashi.id) },
              })
            }
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
