import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, TouchableOpacity, View } from "react-native";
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

function TermsHindi() {
  return (
    <>
      <Section title="स्वीकृति">
        <P>
          इस ऐप का उपयोग करने का अर्थ है कि आप इन शर्तों को पूरी तरह से समझ कर स्वीकार
          करते हैं। यदि आप किसी भी हिस्से से सहमत नहीं हैं, तो कृपया ऐप का उपयोग न करें।
        </P>
      </Section>

      <Section title="सेवा का स्वरूप">
        <P>
          आपका ज्योतिष पारंपरिक वैदिक ज्योतिष की जानकारी मार्गदर्शन और सांस्कृतिक
          अध्ययन के उद्देश्य से प्रस्तुत करता है।
        </P>
        <P>
          यह <strong>चिकित्सकीय, कानूनी या वित्तीय सलाह नहीं है</strong>। महत्वपूर्ण
          जीवन-निर्णयों के लिए कृपया योग्य पेशेवर से परामर्श लें।
        </P>
      </Section>

      <Section title="गणनाओं का आधार">
        <P>
          सभी ग्रह स्थितियाँ astronomy-engine पुस्तकालय से वास्तविक खगोलीय गणनाओं द्वारा
          प्राप्त होती हैं, जिनमें लाहिड़ी अयनांश घटाकर निरयन (सिडरियल) मान निकाला जाता है।
        </P>
        <P>
          फिर भी ज्योतिष व्याख्या स्वभाव से व्याख्यापरक है। हम सटीक भविष्यवाणी की कोई
          गारंटी नहीं देते।
        </P>
      </Section>

      <Section title="आपकी ज़िम्मेदारी">
        <P>
          दर्ज जन्म तिथि, समय और स्थान की शुद्धता आपकी ज़िम्मेदारी है। गलत डेटा से ग़लत
          कुंडली बनेगी — यह तकनीकी सीमा है, कोई दोष नहीं।
        </P>
      </Section>

      <Section title="दायित्व सीमा">
        <P>
          ऐप का उपयोग कर के लिए गए किसी भी निर्णय के परिणामों के लिए हम ज़िम्मेदार नहीं
          हैं। ऐप "जैसा है, वैसा" आधार पर प्रदान किया गया है।
        </P>
      </Section>

      <Section title="बौद्धिक संपदा">
        <P>
          ऐप का कोड, डिज़ाइन, राशि-वर्णन और चित्र हमारी संपत्ति हैं। व्यक्तिगत उपयोग के लिए
          आप अपनी कुंडलियाँ PDF रूप में शेयर कर सकते हैं — व्यावसायिक पुनःप्रकाशन के लिए
          अनुमति आवश्यक है।
        </P>
      </Section>

      <Section title="लागू कानून">
        <P>
          ये शर्तें भारतीय कानून के अधीन हैं। किसी विवाद की स्थिति में, मुंबई के सक्षम
          न्यायालयों का क्षेत्राधिकार होगा।
        </P>
      </Section>

      <Section title="बदलाव">
        <P>
          हम इन शर्तों में परिवर्तन कर सकते हैं। महत्वपूर्ण बदलावों की सूचना ऐप के भीतर दी
          जाएगी।
        </P>
      </Section>
    </>
  );
}

function TermsEnglish() {
  return (
    <>
      <Section title="Acceptance">
        <P>
          By using this app you confirm that you have read and accepted these terms.
          If you disagree with any part, please do not use the app.
        </P>
      </Section>

      <Section title="Nature of the service">
        <P>
          Aapka Jyotish presents traditional Vedic astrology information for guidance,
          cultural study, and entertainment.
        </P>
        <P>
          It is <strong>not medical, legal, or financial advice</strong>. For
          significant life decisions please consult a qualified professional.
        </P>
      </Section>

      <Section title="How calculations are produced">
        <P>
          All planetary positions come from real astronomical calculations via the
          astronomy-engine library, with the Lahiri ayanamsa subtracted to produce
          sidereal values used by Indian astrology.
        </P>
        <P>
          Astrological interpretation is inherently interpretive. We make no
          guarantee of predictive accuracy.
        </P>
      </Section>

      <Section title="Your responsibility">
        <P>
          The accuracy of your entered date, time, and place of birth is your
          responsibility. Incorrect inputs produce an incorrect chart — this is a
          fundamental limit, not a bug.
        </P>
      </Section>

      <Section title="Limitation of liability">
        <P>
          We are not responsible for consequences of any decision made using this
          app. The app is provided "as is" without warranty of any kind.
        </P>
      </Section>

      <Section title="Intellectual property">
        <P>
          The app code, design, rashi descriptions, and artwork are our property. You
          may share your generated PDF charts for personal use; commercial
          republication requires written permission.
        </P>
      </Section>

      <Section title="Governing law">
        <P>
          These terms are governed by the laws of India. Any dispute is subject to
          the exclusive jurisdiction of the competent courts in Mumbai.
        </P>
      </Section>

      <Section title="Changes">
        <P>
          We may revise these terms. Material changes will be announced in-app.
        </P>
      </Section>
    </>
  );
}

export default function TermsScreen() {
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
              {isEnglish ? "Terms of Use" : "नियम व शर्तें"}
            </AppText>
            <AppText variant="caption" muted>
              {isEnglish ? `Effective ${EFFECTIVE_DATE}` : `प्रभावी ${EFFECTIVE_DATE}`}
            </AppText>
          </View>
        </View>

        <View style={{ paddingHorizontal: 16 }}>{isEnglish ? <TermsEnglish /> : <TermsHindi />}</View>
      </ScrollView>
    </SafeAreaView>
  );
}
