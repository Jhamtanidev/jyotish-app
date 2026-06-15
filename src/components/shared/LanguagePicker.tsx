import React, { useState } from "react";
import {
  View,
  TouchableOpacity,
  Modal,
  FlatList,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { Colors } from "../../constants/colors";
import { useLanguage } from "../../hooks/useLanguage";
import { LANGUAGES, LanguageCode } from "../../constants/languages";
import { AppText } from "../ui/Text";
import { Card } from "../ui/Card";

interface LanguagePickerProps {
  showLabel?: boolean;
}

export const LanguagePicker: React.FC<LanguagePickerProps> = ({
  showLabel = true,
}) => {
  const [visible, setVisible] = useState(false);
  const { currentLanguage, setLanguage, currentLangMeta, t } = useLanguage();

  const handleSelect = (code: LanguageCode) => {
    setLanguage(code);
    setVisible(false);
  };

  return (
    <>
      <TouchableOpacity
        onPress={() => setVisible(true)}
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 6,
          backgroundColor: Colors.surface,
          paddingHorizontal: 12,
          paddingVertical: 8,
          borderRadius: 20,
          borderWidth: 1,
          borderColor: Colors.border,
        }}
        activeOpacity={0.7}
      >
        <AppText variant="body">{currentLangMeta?.flag ?? "🇮🇳"}</AppText>
        {showLabel && (
          <AppText variant="bodySmall" weight="medium" color={Colors.text}>
            {currentLangMeta?.label ?? "हिंदी"}
          </AppText>
        )}
        <AppText variant="caption" color={Colors.textMuted}>▾</AppText>
      </TouchableOpacity>

      <Modal visible={visible} animationType="slide" transparent>
        <View style={{ flex: 1, backgroundColor: Colors.overlay, justifyContent: "flex-end" }}>
          <SafeAreaView style={{ backgroundColor: Colors.surfaceElevated, borderTopLeftRadius: 24, borderTopRightRadius: 24 }}>
            <View style={{ padding: 20 }}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <AppText variant="h3" weight="bold">{t("profile.language")}</AppText>
                <TouchableOpacity onPress={() => setVisible(false)}>
                  <AppText variant="body" color={Colors.primary}>{t("common.close")}</AppText>
                </TouchableOpacity>
              </View>
              <FlatList
                data={LANGUAGES}
                keyExtractor={(item) => item.code}
                numColumns={2}
                columnWrapperStyle={{ gap: 10, marginBottom: 10 }}
                renderItem={({ item }) => {
                  const isSelected = item.code === currentLanguage;
                  return (
                    <TouchableOpacity
                      onPress={() => handleSelect(item.code)}
                      style={{
                        flex: 1,
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 10,
                        padding: 14,
                        borderRadius: 12,
                        backgroundColor: isSelected ? "#FFF0E6" : Colors.surface,
                        borderWidth: 1.5,
                        borderColor: isSelected ? Colors.primary : Colors.border,
                      }}
                      activeOpacity={0.7}
                    >
                      <AppText variant="h3">{item.flag}</AppText>
                      <View>
                        <AppText
                          variant="bodySmall"
                          weight="medium"
                          color={isSelected ? Colors.primary : Colors.text}
                        >
                          {item.label}
                        </AppText>
                        <AppText variant="caption" muted>
                          {item.englishLabel}
                        </AppText>
                      </View>
                      {isSelected && (
                        <View style={{ marginLeft: "auto" }}>
                          <AppText variant="body" color={Colors.primary}>✓</AppText>
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                }}
              />
            </View>
          </SafeAreaView>
        </View>
      </Modal>
    </>
  );
};
