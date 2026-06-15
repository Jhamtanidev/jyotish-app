import React, { useRef, useState } from "react";
import {
  View,
  FlatList,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Animated,
  ViewToken,
} from "react-native";
import { useRouter } from "expo-router";
import { Colors } from "../constants/colors";
import { AppText } from "../components/ui/Text";
import { Button } from "../components/ui/Button";
import { LanguagePicker } from "../components/shared/LanguagePicker";
import { useUserStore } from "../store/userStore";
import { useLanguage } from "../hooks/useLanguage";

const { width, height } = Dimensions.get("window");

const ZODIAC_SYMBOLS = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];

const SLIDES = [
  {
    key: "slide1",
    titleKey: "onboarding.slide1_title",
    descKey: "onboarding.slide1_desc",
    emoji: "🔮",
    bg: "#FFF8F0",
    accentColor: Colors.primary,
    symbols: ["☿", "♀", "♂", "♃", "♄", "♅", "♆"],
  },
  {
    key: "slide2",
    titleKey: "onboarding.slide2_title",
    descKey: "onboarding.slide2_desc",
    emoji: "🌍",
    bg: "#F0F8FF",
    accentColor: Colors.info,
    symbols: ["हि", "En", "தமி", "తె", "म", "বা", "ગુ"],
  },
  {
    key: "slide3",
    titleKey: "onboarding.slide3_title",
    descKey: "onboarding.slide3_desc",
    emoji: "⭐",
    bg: "#FFF0F8",
    accentColor: "#9B59B6",
    symbols: ["☀", "☽", "★", "✦", "◈", "⊕", "✧"],
  },
];

function FloatingSymbols({
  symbols,
  color,
}: {
  symbols: string[];
  color: string;
}) {
  const anims = useRef(
    symbols.map(() => ({
      y: new Animated.Value(0),
      opacity: new Animated.Value(0.15 + Math.random() * 0.25),
      x: Math.random() * width,
      top: 60 + Math.random() * (height * 0.45),
      size: 14 + Math.random() * 18,
      duration: 3000 + Math.random() * 3000,
    }))
  ).current;

  React.useEffect(() => {
    anims.forEach((a) => {
      const loop = Animated.loop(
        Animated.sequence([
          Animated.timing(a.y, {
            toValue: -18,
            duration: a.duration,
            useNativeDriver: true,
          }),
          Animated.timing(a.y, {
            toValue: 0,
            duration: a.duration,
            useNativeDriver: true,
          }),
        ])
      );
      loop.start();
    });
  }, []);

  return (
    <>
      {anims.map((a, i) => (
        <Animated.Text
          key={i}
          style={{
            position: "absolute",
            left: a.x,
            top: a.top,
            fontSize: a.size,
            color,
            opacity: a.opacity,
            transform: [{ translateY: a.y }],
          }}
        >
          {symbols[i % symbols.length]}
        </Animated.Text>
      ))}
    </>
  );
}

function SlideItem({
  item,
  t,
}: {
  item: (typeof SLIDES)[number];
  t: (key: string) => string;
}) {
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View
      style={{
        width,
        flex: 1,
        backgroundColor: item.bg,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 32,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <FloatingSymbols symbols={item.symbols} color={item.accentColor} />

      <Animated.View
        style={{
          alignItems: "center",
          transform: [{ scale: scaleAnim }],
          opacity: fadeAnim,
          zIndex: 2,
        }}
      >
        <View
          style={{
            width: 120,
            height: 120,
            borderRadius: 60,
            backgroundColor: Colors.white,
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 32,
            shadowColor: item.accentColor,
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.25,
            shadowRadius: 20,
            elevation: 10,
          }}
        >
          <AppText style={{ fontSize: 56 }}>{item.emoji}</AppText>
        </View>

        <AppText
          variant="h2"
          weight="bold"
          center
          color={Colors.text}
          style={{ marginBottom: 16 }}
        >
          {t(item.titleKey)}
        </AppText>

        <AppText
          variant="body"
          center
          muted
          style={{ lineHeight: 24, maxWidth: 280 }}
        >
          {t(item.descKey)}
        </AppText>

        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 8,
            marginTop: 28,
          }}
        >
          {ZODIAC_SYMBOLS.slice(0, 6).map((s, i) => (
            <View
              key={i}
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: Colors.white,
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 1,
                borderColor: Colors.border,
              }}
            >
              <AppText style={{ fontSize: 18 }}>{s}</AppText>
            </View>
          ))}
        </View>
      </Animated.View>
    </View>
  );
}

export default function OnboardingScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { setOnboarded } = useUserStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const progressAnim = useRef(new Animated.Value(0)).current;

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        const idx = viewableItems[0].index ?? 0;
        setCurrentIndex(idx);
        Animated.spring(progressAnim, {
          toValue: idx,
          friction: 8,
          useNativeDriver: false,
        }).start();
      }
    }
  ).current;

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
    } else {
      handleGetStarted();
    }
  };

  const handleGetStarted = () => {
    setOnboarded();
    router.replace("/(tabs)/home");
  };

  const isLast = currentIndex === SLIDES.length - 1;
  const currentSlide = SLIDES[currentIndex];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: currentSlide.bg }}>
      <StatusBar barStyle="dark-content" backgroundColor={currentSlide.bg} />

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          paddingHorizontal: 20,
          paddingTop: 12,
          paddingBottom: 8,
        }}
      >
        <LanguagePicker showLabel />
        <TouchableOpacity onPress={handleGetStarted} hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
          <AppText variant="body" weight="medium" color={Colors.textMuted}>
            {t("onboarding.skip")}
          </AppText>
        </TouchableOpacity>
      </View>

      <FlatList
        ref={flatListRef}
        data={SLIDES}
        keyExtractor={(item) => item.key}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
        renderItem={({ item }) => <SlideItem item={item} t={t} />}
        style={{ flex: 1 }}
      />

      <View
        style={{
          paddingHorizontal: 28,
          paddingBottom: 36,
          paddingTop: 20,
          backgroundColor: currentSlide.bg,
          gap: 20,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            gap: 8,
          }}
        >
          {SLIDES.map((_, i) => {
            const isActive = i === currentIndex;
            return (
              <TouchableOpacity
                key={i}
                onPress={() => flatListRef.current?.scrollToIndex({ index: i, animated: true })}
              >
                <View
                  style={{
                    height: 6,
                    width: isActive ? 28 : 8,
                    borderRadius: 3,
                    backgroundColor: isActive ? currentSlide.accentColor : Colors.border,
                  }}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        <Button
          label={isLast ? t("onboarding.get_started") : t("common.next")}
          variant="primary"
          size="lg"
          fullWidth
          onPress={handleNext}
          style={{ backgroundColor: currentSlide.accentColor, borderColor: currentSlide.accentColor }}
        />

        {!isLast && (
          <TouchableOpacity onPress={handleGetStarted} style={{ alignItems: "center" }}>
            <AppText variant="bodySmall" color={Colors.textMuted}>
              {t("onboarding.skip")} →
            </AppText>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}
