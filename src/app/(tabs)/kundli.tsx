import DateTimePicker, {
  type DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Platform,
  ScrollView,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { LanguagePicker } from "../../components/shared/LanguagePicker";
import { PlacePicker, type PlaceValue } from "../../components/shared/PlacePicker";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { AppText } from "../../components/ui/Text";
import { Colors } from "../../constants/colors";
import { RASHIS } from "../../data/rashiData";
import { useLanguage } from "../../hooks/useLanguage";
import { useKundliStore } from "../../store/kundliStore";

type Tab = "create" | "saved";

function pad2(n: number): string {
  return n.toString().padStart(2, "0");
}
function dateToYmd(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}
function timeToHm(d: Date): string {
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

const DELHI_DEFAULT: PlaceValue = {
  name: "Delhi",
  displayLabel: "Delhi, Delhi, India",
  lat: 28.6139,
  lon: 77.209,
};

export default function KundliScreen() {
  const { t, isEnglish } = useLanguage();
  const router = useRouter();
  const kundlis = useKundliStore((s) => s.list);
  const isLoaded = useKundliStore((s) => s.isLoaded);
  const loadAll = useKundliStore((s) => s.loadAll);
  const remove = useKundliStore((s) => s.remove);

  const [tab, setTab] = useState<Tab>("create");

  const [name, setName] = useState("");
  const [dob, setDob] = useState(new Date(2000, 0, 1));
  const [tob, setTob] = useState(() => {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    return d;
  });
  const [place, setPlace] = useState<PlaceValue | null>(null);
  const [showDate, setShowDate] = useState(false);
  const [showTime, setShowTime] = useState(false);

  useEffect(() => {
    if (!isLoaded) loadAll();
  }, [isLoaded, loadAll]);

  const handleGenerate = () => {
    const p = place ?? DELHI_DEFAULT;
    router.push({
      pathname: "/kundli/result",
      params: {
        name,
        dob: dateToYmd(dob),
        tob: timeToHm(tob),
        placeName: p.name,
        placeLabel: p.displayLabel,
        lat: String(p.lat),
        lon: String(p.lon),
      },
    });
  };

  const confirmDelete = (id: string, label: string) => {
    Alert.alert(
      isEnglish ? "Delete kundli?" : "कुंडली हटाएं?",
      label,
      [
        { text: isEnglish ? "Cancel" : "रद्द करें", style: "cancel" },
        {
          text: isEnglish ? "Delete" : "हटाएं",
          style: "destructive",
          onPress: () => remove(id),
        },
      ]
    );
  };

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
            marginBottom: 12,
          }}
        >
          <AppText variant="h2" weight="bold">
            {t("kundli.title")}
          </AppText>
          <LanguagePicker />
        </View>

        {/* Tab toggle */}
        <View
          style={{
            flexDirection: "row",
            marginHorizontal: 16,
            marginBottom: 16,
            backgroundColor: Colors.surface,
            borderRadius: 12,
            padding: 4,
          }}
        >
          {(["create", "saved"] as Tab[]).map((tk) => (
            <TouchableOpacity
              key={tk}
              activeOpacity={0.8}
              onPress={() => setTab(tk)}
              style={{
                flex: 1,
                paddingVertical: 8,
                borderRadius: 9,
                alignItems: "center",
                backgroundColor: tab === tk ? Colors.primary : "transparent",
              }}
            >
              <AppText
                variant="bodySmall"
                weight="medium"
                color={tab === tk ? Colors.white : Colors.textSecondary}
              >
                {tk === "create"
                  ? isEnglish ? "Create" : "कुंडली बनाएं"
                  : isEnglish ? "Saved" : "मेरी कुंडलियां"}
              </AppText>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ paddingHorizontal: 16 }}>
          {tab === "create" ? (
            <Card>
              <AppText variant="h4" weight="bold" style={{ marginBottom: 10 }}>
                {t("kundli.details")}
              </AppText>

              <AppText variant="label" muted style={{ marginBottom: 4 }}>
                {t("kundli.name")}
              </AppText>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder={t("kundli.name_placeholder")}
                placeholderTextColor={Colors.textMuted}
                style={{
                  borderWidth: 1,
                  borderColor: Colors.border,
                  borderRadius: 10,
                  paddingHorizontal: 12,
                  paddingVertical: 10,
                  color: Colors.text,
                  marginBottom: 12,
                }}
              />

              <View style={{ flexDirection: "row", gap: 10, marginBottom: 12 }}>
                <View style={{ flex: 1 }}>
                  <AppText variant="label" muted style={{ marginBottom: 4 }}>
                    {t("kundli.dob")}
                  </AppText>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => setShowDate(true)}
                    style={{
                      borderWidth: 1,
                      borderColor: Colors.border,
                      borderRadius: 10,
                      paddingHorizontal: 12,
                      paddingVertical: 12,
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <Ionicons name="calendar" size={16} color={Colors.primary} />
                    <AppText variant="body">{dateToYmd(dob)}</AppText>
                  </TouchableOpacity>
                </View>
                <View style={{ flex: 1 }}>
                  <AppText variant="label" muted style={{ marginBottom: 4 }}>
                    {t("kundli.tob")}
                  </AppText>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => setShowTime(true)}
                    style={{
                      borderWidth: 1,
                      borderColor: Colors.border,
                      borderRadius: 10,
                      paddingHorizontal: 12,
                      paddingVertical: 12,
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <Ionicons name="time" size={16} color={Colors.primary} />
                    <AppText variant="body">{timeToHm(tob)}</AppText>
                  </TouchableOpacity>
                </View>
              </View>

              <AppText variant="label" muted style={{ marginBottom: 4 }}>
                {t("kundli.pob")}
              </AppText>
              <PlacePicker value={place} onSelect={setPlace} />

              <View style={{ height: 14 }} />
              <Button
                label={t("kundli.generate")}
                onPress={handleGenerate}
                fullWidth
                size="lg"
                disabled={!name.trim()}
              />

              {showDate && (
                <DateTimePicker
                  value={dob}
                  mode="date"
                  display={Platform.OS === "ios" ? "spinner" : "default"}
                  maximumDate={new Date()}
                  minimumDate={new Date(1900, 0, 1)}
                  onChange={(_: DateTimePickerEvent, d?: Date) => {
                    if (Platform.OS === "android") setShowDate(false);
                    if (d) setDob(d);
                  }}
                />
              )}
              {showTime && (
                <DateTimePicker
                  value={tob}
                  mode="time"
                  display={Platform.OS === "ios" ? "spinner" : "default"}
                  onChange={(_: DateTimePickerEvent, d?: Date) => {
                    if (Platform.OS === "android") setShowTime(false);
                    if (d) setTob(d);
                  }}
                />
              )}
            </Card>
          ) : kundlis.length === 0 ? (
            <Card variant="filled" style={{ alignItems: "center", paddingVertical: 32 }}>
              <Ionicons name="bookmark" size={32} color={Colors.primary} />
              <AppText variant="body" muted center style={{ marginTop: 10 }}>
                {isEnglish
                  ? "No saved kundlis yet. Create one from the other tab."
                  : "कोई कुंडली सहेजी नहीं गई। दूसरे टैब से कुंडली बनाएं।"}
              </AppText>
            </Card>
          ) : (
            <View style={{ gap: 10 }}>
              {kundlis.map((k) => {
                const r = RASHIS[k.lagnaRashi];
                return (
                  <Card
                    key={k.id}
                    variant="elevated"
                    onPress={() => router.push({ pathname: "/kundli/result", params: { savedId: k.id } })}
                  >
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                      <AppText style={{ fontSize: 32, lineHeight: 40 }}>{r.emoji}</AppText>
                      <View style={{ flex: 1 }}>
                        <AppText variant="h4" weight="bold">
                          {k.name}
                        </AppText>
                        <AppText variant="caption" muted>
                          🎂 {k.dob} {k.tob} · 📍 {k.pob}
                        </AppText>
                        <View style={{ flexDirection: "row", gap: 6, marginTop: 4 }}>
                          <Badge label={`लग्न: ${isEnglish ? r.nameEn : r.nameHi}`} variant="primary" />
                        </View>
                      </View>
                      <TouchableOpacity
                        onPress={() => confirmDelete(k.id, k.name)}
                        style={{ padding: 8 }}
                        activeOpacity={0.7}
                      >
                        <Ionicons name="trash-outline" size={18} color={Colors.danger} />
                      </TouchableOpacity>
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
