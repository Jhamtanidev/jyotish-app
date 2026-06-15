import DateTimePicker, {
  type DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { PlacePicker, type PlaceValue } from "../components/shared/PlacePicker";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { AppText } from "../components/ui/Text";
import { Colors } from "../constants/colors";
import { useLanguage } from "../hooks/useLanguage";
import { computeGunaMilan, type GunaMilanResult } from "../utils/gunaMilan";
import { parseBirthDateIST, tryOrFallback } from "../utils/validation";

interface PersonState {
  name: string;
  dob: Date;
  tob: Date;
  place: PlaceValue | null;
}

function pad2(n: number): string {
  return n.toString().padStart(2, "0");
}
function dateToYmd(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}
function timeToHm(d: Date): string {
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function initPerson(defaultYear: number): PersonState {
  const tob = new Date();
  tob.setHours(12, 0, 0, 0);
  return { name: "", dob: new Date(defaultYear, 0, 1), tob, place: null };
}

function PersonForm({
  title,
  emoji,
  person,
  onChange,
}: {
  title: string;
  emoji: string;
  person: PersonState;
  onChange: (p: PersonState) => void;
}) {
  const { t } = useLanguage();
  const [showDate, setShowDate] = useState(false);
  const [showTime, setShowTime] = useState(false);

  return (
    <Card style={{ marginBottom: 14 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 10 }}>
        <AppText style={{ fontSize: 22, lineHeight: 28 }}>{emoji}</AppText>
        <AppText variant="h4" weight="bold">
          {title}
        </AppText>
      </View>

      <TextInput
        value={person.name}
        onChangeText={(v) => onChange({ ...person, name: v })}
        placeholder={t("kundli.name_placeholder")}
        placeholderTextColor={Colors.textMuted}
        style={{
          borderWidth: 1,
          borderColor: Colors.border,
          borderRadius: 10,
          paddingHorizontal: 12,
          paddingVertical: 10,
          color: Colors.text,
          marginBottom: 10,
        }}
      />

      <View style={{ flexDirection: "row", gap: 10, marginBottom: 10 }}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setShowDate(true)}
          style={{
            flex: 1,
            borderWidth: 1,
            borderColor: Colors.border,
            borderRadius: 10,
            paddingHorizontal: 12,
            paddingVertical: 11,
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
          }}
        >
          <Ionicons name="calendar" size={16} color={Colors.primary} />
          <AppText variant="bodySmall">{dateToYmd(person.dob)}</AppText>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setShowTime(true)}
          style={{
            flex: 1,
            borderWidth: 1,
            borderColor: Colors.border,
            borderRadius: 10,
            paddingHorizontal: 12,
            paddingVertical: 11,
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
          }}
        >
          <Ionicons name="time" size={16} color={Colors.primary} />
          <AppText variant="bodySmall">{timeToHm(person.tob)}</AppText>
        </TouchableOpacity>
      </View>

      <PlacePicker value={person.place} onSelect={(p) => onChange({ ...person, place: p })} />

      {showDate && (
        <DateTimePicker
          value={person.dob}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          maximumDate={new Date()}
          minimumDate={new Date(1900, 0, 1)}
          onChange={(_: DateTimePickerEvent, d?: Date) => {
            if (Platform.OS === "android") setShowDate(false);
            if (d) onChange({ ...person, dob: d });
          }}
        />
      )}
      {showTime && (
        <DateTimePicker
          value={person.tob}
          mode="time"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={(_: DateTimePickerEvent, d?: Date) => {
            if (Platform.OS === "android") setShowTime(false);
            if (d) onChange({ ...person, tob: d });
          }}
        />
      )}
    </Card>
  );
}

function birthDate(p: PersonState): Date | null {
  return parseBirthDateIST(dateToYmd(p.dob), timeToHm(p.tob));
}

function verdictColor(v: GunaMilanResult["verdict"]): string {
  if (v === "excellent") return Colors.success;
  if (v === "good") return Colors.info;
  if (v === "average") return Colors.warning;
  return Colors.danger;
}

export default function MatchScreen() {
  const { t, isEnglish } = useLanguage();
  const router = useRouter();

  const [groom, setGroom] = useState<PersonState>(() => initPerson(1995));
  const [bride, setBride] = useState<PersonState>(() => initPerson(1997));
  const [result, setResult] = useState<GunaMilanResult | null>(null);

  const onCalculate = () => {
    const gd = birthDate(groom);
    const bd = birthDate(bride);
    if (!gd || !bd) return; // pickers always produce valid Dates, but guard anyway
    const res = tryOrFallback<GunaMilanResult | null>(
      () =>
        computeGunaMilan(
          { date: gd, latitude: groom.place?.lat, longitude: groom.place?.lon },
          { date: bd, latitude: bride.place?.lat, longitude: bride.place?.lon }
        ),
      null,
      "computeGunaMilan"
    );
    if (res) setResult(res);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }} edges={["top"]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            paddingHorizontal: 16,
            paddingTop: 8,
            marginBottom: 6,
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
            <AppText variant="h2" weight="bold">
              {t("match.title")}
            </AppText>
            <AppText variant="caption" muted>
              {t("match.subtitle")}
            </AppText>
          </View>
        </View>

        <View style={{ paddingHorizontal: 16, paddingTop: 14 }}>
          <PersonForm title={t("match.groom_details")} emoji="🤵" person={groom} onChange={setGroom} />
          <PersonForm title={t("match.bride_details")} emoji="👰" person={bride} onChange={setBride} />

          <Button label={t("match.calculate")} fullWidth size="lg" onPress={onCalculate} />

          {result && (
            <View style={{ marginTop: 18 }}>
              {/* Total */}
              <Card
                variant="elevated"
                style={{
                  alignItems: "center",
                  paddingVertical: 22,
                  marginBottom: 14,
                  backgroundColor: "#FFF8EE",
                }}
              >
                <AppText variant="caption" muted>
                  {t("match.total_score")}
                </AppText>
                <AppText
                  variant="h1"
                  weight="bold"
                  color={verdictColor(result.verdict)}
                  style={{ fontSize: 44, lineHeight: 54 }}
                >
                  {result.total} / {result.max}
                </AppText>
                <AppText
                  variant="body"
                  weight="medium"
                  color={verdictColor(result.verdict)}
                  center
                  style={{ marginTop: 6 }}
                >
                  {t(`match.result_${result.verdict}`)}
                </AppText>
                <View style={{ flexDirection: "row", gap: 8, marginTop: 12 }}>
                  <Badge
                    label={`🤵 ${result.manglik.boy ? t("match.manglik") : t("match.not_manglik")}`}
                    variant={result.manglik.boy ? "danger" : "success"}
                  />
                  <Badge
                    label={`👰 ${result.manglik.girl ? t("match.manglik") : t("match.not_manglik")}`}
                    variant={result.manglik.girl ? "danger" : "success"}
                  />
                </View>
                <AppText variant="caption" muted center style={{ marginTop: 6 }}>
                  {isEnglish ? result.manglik.status : result.manglik.statusHi}
                </AppText>
              </Card>

              {/* Kootas */}
              {result.kootas.map((k) => {
                const pct = k.obtained / k.max;
                const barColor =
                  pct >= 0.75
                    ? Colors.success
                    : pct >= 0.5
                      ? Colors.info
                      : pct >= 0.25
                        ? Colors.warning
                        : Colors.danger;
                return (
                  <Card key={k.key} style={{ marginBottom: 10 }}>
                    <View
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <View style={{ flex: 1 }}>
                        <AppText variant="body" weight="bold">
                          {k.nameHi} · {k.name}
                        </AppText>
                        <AppText variant="caption" muted>
                          {k.description}
                        </AppText>
                      </View>
                      <AppText variant="h4" weight="bold" color={barColor}>
                        {k.obtained}/{k.max}
                      </AppText>
                    </View>
                    <View
                      style={{
                        height: 6,
                        backgroundColor: Colors.border,
                        borderRadius: 3,
                        marginTop: 8,
                        overflow: "hidden",
                      }}
                    >
                      <View
                        style={{
                          width: `${pct * 100}%`,
                          height: "100%",
                          backgroundColor: barColor,
                        }}
                      />
                    </View>
                  </Card>
                );
              })}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
