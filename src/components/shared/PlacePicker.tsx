import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Modal,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Colors } from "../../constants/colors";
import { useLanguage } from "../../hooks/useLanguage";
import {
  searchOfflineFallback,
  searchPlaces,
  type GeoPlace,
} from "../../utils/geocoding";
import { AppText } from "../ui/Text";

export interface PlaceValue {
  name: string;
  displayLabel: string;
  lat: number;
  lon: number;
}

interface Props {
  value: PlaceValue | null;
  onSelect: (place: PlaceValue) => void;
  placeholder?: string;
}

const DEBOUNCE_MS = 400;

export const PlacePicker: React.FC<Props> = ({ value, onSelect, placeholder }) => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GeoPlace[]>([]);
  const [loading, setLoading] = useState(false);
  const [offline, setOffline] = useState(false);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!open) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    if (abortRef.current) abortRef.current.abort();

    const q = query.trim();
    if (q.length < 3) {
      setResults(searchOfflineFallback(q));
      setOffline(false);
      setLoading(false);
      return;
    }

    setLoading(true);
    timerRef.current = setTimeout(async () => {
      const ctrl = new AbortController();
      abortRef.current = ctrl;
      const hits = await searchPlaces(q, ctrl.signal);
      if (ctrl.signal.aborted) return;
      if (hits.length === 0) {
        setResults(searchOfflineFallback(q));
        setOffline(true);
      } else {
        setResults(hits);
        setOffline(false);
      }
      setLoading(false);
    }, DEBOUNCE_MS);
  }, [query, open]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (abortRef.current) abortRef.current.abort();
    };
  }, []);

  const onPick = (p: GeoPlace) => {
    onSelect({
      name: p.name,
      displayLabel: p.displayLabel,
      lat: p.latitude,
      lon: p.longitude,
    });
    setOpen(false);
  };

  return (
    <>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => {
          setQuery("");
          setResults(searchOfflineFallback(""));
          setOpen(true);
        }}
        style={{
          borderWidth: 1,
          borderColor: Colors.border,
          borderRadius: 12,
          paddingHorizontal: 14,
          paddingVertical: 12,
          backgroundColor: Colors.surfaceElevated,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <View style={{ flex: 1 }}>
          <AppText
            variant="body"
            color={value ? Colors.text : Colors.textMuted}
            numberOfLines={1}
          >
            {value?.displayLabel ?? value?.name ?? placeholder ?? t("kundli.pob_placeholder")}
          </AppText>
        </View>
        <Ionicons name="search" size={16} color={Colors.textMuted} />
      </TouchableOpacity>

      <Modal visible={open} animationType="slide" transparent>
        <View style={{ flex: 1, backgroundColor: Colors.overlay, justifyContent: "flex-end" }}>
          <SafeAreaView
            edges={["bottom"]}
            style={{
              backgroundColor: Colors.surfaceElevated,
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              maxHeight: "85%",
              minHeight: "60%",
            }}
          >
            <View style={{ padding: 20, flex: 1 }}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <AppText variant="h3" weight="bold">
                  {t("kundli.pick_city")}
                </AppText>
                <TouchableOpacity onPress={() => setOpen(false)}>
                  <AppText variant="body" color={Colors.primary}>
                    {t("common.close")}
                  </AppText>
                </TouchableOpacity>
              </View>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  borderWidth: 1,
                  borderColor: Colors.border,
                  borderRadius: 10,
                  paddingHorizontal: 10,
                  marginBottom: 8,
                  backgroundColor: Colors.background,
                }}
              >
                <Ionicons name="search" size={16} color={Colors.textMuted} />
                <TextInput
                  value={query}
                  onChangeText={setQuery}
                  placeholder={t("kundli.search_city")}
                  placeholderTextColor={Colors.textMuted}
                  autoFocus
                  style={{
                    flex: 1,
                    paddingHorizontal: 8,
                    paddingVertical: 10,
                    color: Colors.text,
                  }}
                />
                {loading && <ActivityIndicator size="small" color={Colors.primary} />}
              </View>

              {query.length > 0 && query.length < 3 && (
                <AppText variant="caption" muted style={{ marginBottom: 6 }}>
                  कम से कम 3 अक्षर लिखें / Type at least 3 characters
                </AppText>
              )}

              {offline && (
                <AppText variant="caption" muted style={{ marginBottom: 6 }}>
                  ⚠️ ऑनलाइन खोज विफल — फॉलबैक सूची दिखा रहे हैं
                </AppText>
              )}

              <FlatList
                data={results}
                keyExtractor={(p, idx) => `${p.name}-${p.latitude}-${p.longitude}-${idx}`}
                keyboardShouldPersistTaps="handled"
                renderItem={({ item }) => (
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => onPick(item)}
                    style={{
                      paddingVertical: 12,
                      borderBottomWidth: 1,
                      borderBottomColor: Colors.border,
                    }}
                  >
                    <AppText variant="body" weight="medium">
                      {item.name}
                    </AppText>
                    <AppText variant="caption" muted>
                      {[item.admin1, item.country].filter(Boolean).join(", ")} ·{" "}
                      {item.latitude.toFixed(2)}°, {item.longitude.toFixed(2)}°
                    </AppText>
                  </TouchableOpacity>
                )}
                ListEmptyComponent={
                  !loading ? (
                    <AppText variant="body" muted center style={{ marginTop: 30 }}>
                      {query.length >= 3
                        ? "कोई स्थान नहीं मिला"
                        : "लोकप्रिय शहर"}
                    </AppText>
                  ) : null
                }
              />
            </View>
          </SafeAreaView>
        </View>
      </Modal>
    </>
  );
};
