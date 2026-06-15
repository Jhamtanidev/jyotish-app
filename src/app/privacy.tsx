import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Linking, ScrollView, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Card } from "../components/ui/Card";
import { AppText } from "../components/ui/Text";
import { Colors } from "../constants/colors";
import { useLanguage } from "../hooks/useLanguage";

const EFFECTIVE_DATE = "13 June 2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card style={{ marginBottom: 12 }}>
      <AppText variant="h4" weight="bold" color={Colors.primaryDark} style={{ marginBottom: 6 }}>
        {title}
      </AppText>
      {children}
    </Card>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return (
    <AppText variant="body" color={Colors.textSecondary} style={{ marginBottom: 6 }}>
      {children}
    </AppText>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <View style={{ flexDirection: "row", gap: 8, marginBottom: 4 }}>
      <AppText variant="body" color={Colors.primary}>
        •
      </AppText>
      <AppText variant="body" color={Colors.textSecondary} style={{ flex: 1 }}>
        {children}
      </AppText>
    </View>
  );
}

function PrivacyHindi() {
  return (
    <>
      <Section title="हम क्या एकत्र करते हैं">
        <P>संक्षेप में: <strong>कुछ नहीं</strong> जो आपके फ़ोन से बाहर जाए।</P>
        <Bullet>आपका नाम, जन्म तिथि, समय और स्थान केवल आपके डिवाइस की लोकल स्टोरेज में रहते हैं।</Bullet>
        <Bullet>हम कोई एनालिटिक्स, ट्रैकर, विज्ञापन-SDK या क्रैश-रिपोर्टर इस्तेमाल नहीं करते।</Bullet>
        <Bullet>हम कोई अकाउंट नहीं बनवाते — कोई लॉगिन नहीं, कोई पासवर्ड नहीं।</Bullet>
      </Section>

      <Section title="एकमात्र नेटवर्क अनुरोध">
        <P>
          पूरे ऐप में केवल एक बाहरी कॉल है: जब आप किसी शहर का नाम टाइप करते हैं, तो उसे
          Open-Meteo की सार्वजनिक geocoding सेवा (HTTPS) पर भेजा जाता है ताकि उसका
          अक्षांश-देशांतर मिल सके।
        </P>
        <Bullet>केवल आपका टाइप किया हुआ शब्द जाता है — कोई पहचान, कोई जन्म डेटा नहीं।</Bullet>
        <Bullet>हम कोई API key इस्तेमाल नहीं करते; आप पूरा कोड {`<src/utils/geocoding.ts>`} में देख सकते हैं।</Bullet>
      </Section>

      <Section title="स्थान (Location) अनुमति">
        <P>
          पंचांग और लग्न की गणना आपके वर्तमान शहर के सूर्योदय-सूर्यास्त पर निर्भर करती है।
          इसलिए ऐप एक बार आपसे स्थान की अनुमति माँगता है।
        </P>
        <Bullet>केवल "उपयोग के समय" — पृष्ठभूमि में नहीं।</Bullet>
        <Bullet>केवल coarse (मोटी) सटीकता — सटीक GPS नहीं।</Bullet>
        <Bullet>स्थान कभी भी डिवाइस से बाहर नहीं भेजा जाता।</Bullet>
        <Bullet>आप अनुमति देने से इनकार कर सकते हैं — तब हम दिल्ली को डिफ़ॉल्ट मान लेते हैं।</Bullet>
      </Section>

      <Section title="डेटा कैसे हटाएँ">
        <Bullet>"मेरी कुंडलियाँ" टैब से किसी भी सहेजी कुंडली के बगल बने कूड़ेदान आइकन को दबाएँ।</Bullet>
        <Bullet>ऐप अनइंस्टॉल करने पर आपका सब लोकल डेटा अपने आप हट जाता है।</Bullet>
      </Section>

      <Section title="बच्चों की गोपनीयता">
        <P>
          ऐप किसी विशेष उम्र को लक्षित नहीं करता और न ही जानबूझकर 13 वर्ष से कम के बच्चों
          से कोई डेटा एकत्र करता है। चूँकि हम कुछ भी सर्वर पर नहीं भेजते, बच्चों की
          जानकारी के संग्रहण का प्रश्न ही नहीं उठता।
        </P>
      </Section>

      <Section title="भविष्य के बदलाव">
        <P>
          यदि कभी हम कोई सिंक या क्लाउड-बैकअप फ़ीचर जोड़ें तो जन्म डेटा को एन्क्रिप्टेड
          स्टोरेज में और TLS के ज़रिए ही भेजा जाएगा, और इस नीति को पहले से अपडेट किया
          जाएगा।
        </P>
      </Section>

      <Section title="संपर्क">
        <P>प्रतिक्रिया या प्रश्न के लिए:</P>
        <TouchableOpacity
          onPress={() => Linking.openURL("mailto:support@aapkajyotish.app")}
          activeOpacity={0.7}
        >
          <AppText variant="body" weight="bold" color={Colors.primary}>
            ✉️ support@aapkajyotish.app
          </AppText>
        </TouchableOpacity>
      </Section>
    </>
  );
}

function PrivacyEnglish() {
  return (
    <>
      <Section title="What we collect">
        <P>The short answer: <strong>nothing</strong> that ever leaves your phone.</P>
        <Bullet>Your name, date, time, and place of birth live only in this device's local storage.</Bullet>
        <Bullet>We use no analytics, no trackers, no ad SDKs, no crash reporters.</Bullet>
        <Bullet>There is no account — no login, no password.</Bullet>
      </Section>

      <Section title="The only network call">
        <P>
          The entire app makes exactly one outbound HTTPS request: when you type a city
          name, we send that text to Open-Meteo's public geocoding service to look up
          the latitude and longitude.
        </P>
        <Bullet>Only the typed query is sent — no identity, no birth data.</Bullet>
        <Bullet>No API keys are involved; you can audit the call yourself in src/utils/geocoding.ts.</Bullet>
      </Section>

      <Section title="Location permission">
        <P>
          Panchang and Lagna calculations depend on sunrise/sunset at your current
          city. So the app asks for location once.
        </P>
        <Bullet>"When in use" only — never in the background.</Bullet>
        <Bullet>Coarse accuracy only — not fine GPS.</Bullet>
        <Bullet>Your location never leaves this device.</Bullet>
        <Bullet>If you deny the permission, we fall back to Delhi as the default.</Bullet>
      </Section>

      <Section title="How to delete data">
        <Bullet>Tap the trash icon next to any saved kundli in the "Saved" tab.</Bullet>
        <Bullet>Uninstalling the app removes all local data automatically.</Bullet>
      </Section>

      <Section title="Children's privacy">
        <P>
          The app does not target any specific age group and does not knowingly collect
          data from children under 13. Since we send nothing to a server, the question
          of child data collection does not really arise.
        </P>
      </Section>

      <Section title="Future changes">
        <P>
          If we ever add a sync or cloud-backup feature, birth data will travel only
          over TLS and live at rest only in encrypted storage. This policy will be
          updated before any such feature ships.
        </P>
      </Section>

      <Section title="Contact">
        <P>For feedback or questions:</P>
        <TouchableOpacity
          onPress={() => Linking.openURL("mailto:support@aapkajyotish.app")}
          activeOpacity={0.7}
        >
          <AppText variant="body" weight="bold" color={Colors.primary}>
            ✉️ support@aapkajyotish.app
          </AppText>
        </TouchableOpacity>
      </Section>
    </>
  );
}

export default function PrivacyScreen() {
  const { isEnglish } = useLanguage();
  const router = useRouter();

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
            marginBottom: 14,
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
              {isEnglish ? "Privacy Policy" : "गोपनीयता नीति"}
            </AppText>
            <AppText variant="caption" muted>
              {isEnglish ? `Effective ${EFFECTIVE_DATE}` : `प्रभावी ${EFFECTIVE_DATE}`}
            </AppText>
          </View>
        </View>

        <View style={{ paddingHorizontal: 16 }}>
          <Card
            variant="elevated"
            style={{
              marginBottom: 14,
              backgroundColor: "#FFF8EE",
              borderLeftWidth: 4,
              borderLeftColor: Colors.primary,
            }}
          >
            <AppText variant="body" weight="medium" color={Colors.primaryDark}>
              {isEnglish
                ? "Aapka Jyotish is offline-first. Your birth details never leave this device."
                : "आपका ज्योतिष ऑफ़लाइन-प्रथम है। आपका जन्म विवरण इस डिवाइस से कभी बाहर नहीं जाता।"}
            </AppText>
          </Card>

          {isEnglish ? <PrivacyEnglish /> : <PrivacyHindi />}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
