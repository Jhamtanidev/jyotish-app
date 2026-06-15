export interface RashiData {
  id: number;
  key: string;
  symbol: string;
  emoji: string;
  nameHi: string;
  nameEn: string;
  lordHi: string;
  lordEn: string;
  element: "fire" | "earth" | "air" | "water";
  elementHi: string;
  quality: string;
  luckyNumbers: number[];
  luckyColorsHi: string[];
  luckyColorsEn: string[];
  luckyDayHi: string;
  luckyDayEn: string;
  luckyGemHi: string;
  luckyGemEn: string;
  bodyPart: string;
  personalityHi: string;
  personalityEn: string;
  strengthsHi: string[];
  strengthsEn: string[];
  weaknessesHi: string[];
  weaknessesEn: string[];
  careerHi: string;
  careerEn: string;
  loveHi: string;
  loveEn: string;
  healthHi: string;
  healthEn: string;
  compatible: number[];
  incompatible: number[];
  mantraHi: string;
  dates: string;
}

export const RASHIS: RashiData[] = [
  {
    id: 0,
    key: "mesha",
    symbol: "♈",
    emoji: "🐏",
    nameHi: "मेष",
    nameEn: "Aries",
    lordHi: "मंगल",
    lordEn: "Mars",
    element: "fire",
    elementHi: "अग्नि",
    quality: "चर",
    luckyNumbers: [9, 1, 8],
    luckyColorsHi: ["लाल", "नारंगी", "केसरिया"],
    luckyColorsEn: ["Red", "Orange", "Saffron"],
    luckyDayHi: "मंगलवार",
    luckyDayEn: "Tuesday",
    luckyGemHi: "मूंगा",
    luckyGemEn: "Red Coral",
    bodyPart: "सिर",
    personalityHi:
      "मेष राशि कालपुरुष की पहली राशि है और इसके जातक जन्मजात नेता होते हैं। मंगल के स्वामित्व के कारण इनमें अदम्य साहस, ऊर्जा और पहल करने की क्षमता होती है। ये लोग किसी भी काम को शुरू करने में सबसे आगे रहते हैं और चुनौतियों से कभी पीछे नहीं हटते। स्वभाव से सीधे, स्पष्टवादी और उत्साही होते हैं — जो मन में होता है वही कहते हैं। हालांकि जल्दबाज़ी और अधीरता इनकी सबसे बड़ी परीक्षा होती है, पर इनका जोश और ईमानदारी हर जगह इन्हें प्रिय बनाती है।",
    personalityEn:
      "Mesha is the first sign of the zodiac, and its natives are born leaders. Ruled by Mangal (Mars), they possess fearless courage, raw energy, and a pioneering spirit. They are always the first to start something new and never back down from a challenge. Direct, honest, and enthusiastic by nature — they say exactly what they think. Impatience is their greatest test, but their passion and sincerity win hearts everywhere.",
    strengthsHi: ["साहसी और निडर", "जन्मजात नेतृत्व क्षमता", "ऊर्जावान और उत्साही", "ईमानदार और स्पष्टवादी", "तुरंत निर्णय लेने की क्षमता"],
    strengthsEn: ["Courageous and fearless", "Natural leadership", "Energetic and enthusiastic", "Honest and direct", "Quick decision-maker"],
    weaknessesHi: ["जल्दबाज़ी और अधीरता", "क्रोध पर नियंत्रण की कमी", "ज़िद्दीपन", "काम अधूरा छोड़ने की प्रवृत्ति"],
    weaknessesEn: ["Impatience and haste", "Quick temper", "Stubbornness", "Tendency to leave work unfinished"],
    careerHi:
      "मंगल की ऊर्जा मेष जातकों को सेना, पुलिस, खेल, सर्जरी और इंजीनियरिंग जैसे क्षेत्रों में सफलता दिलाती है। ये उत्कृष्ट उद्यमी बनते हैं क्योंकि जोखिम लेने से नहीं डरते। नेतृत्व वाली भूमिकाएं — टीम लीडर, मैनेजर, राजनेता — इनके लिए स्वाभाविक हैं। अधीनस्थ रहकर काम करना इन्हें रास नहीं आता, इसलिए स्वतंत्र काम सर्वोत्तम है।",
    careerEn:
      "Mars energy brings Mesha natives success in defense, police, sports, surgery, and engineering. They make excellent entrepreneurs because they are unafraid of risk. Leadership roles — team lead, manager, politician — come naturally. Working under others frustrates them, so independent ventures suit them best.",
    loveHi:
      "प्रेम में मेष जातक तीव्र, भावुक और समर्पित होते हैं। ये पहल करने में संकोच नहीं करते और अपने साथी पर खुलकर प्रेम लुटाते हैं। हालांकि इनका अधिकार-भाव और जल्द गुस्सा रिश्ते में तनाव ला सकता है। सिंह और धनु राशि के साथ इनका तालमेल सर्वश्रेष्ठ रहता है।",
    loveEn:
      "In love, Mesha natives are intense, passionate, and devoted. They never hesitate to make the first move and shower their partner with affection. However, possessiveness and a quick temper can strain relationships. Their best harmony is with Simha and Dhanu.",
    healthHi:
      "मेष का स्वामित्व सिर पर है, इसलिए सिरदर्द, माइग्रेन और आंखों की समस्याएं हो सकती हैं। अत्यधिक ऊर्जा से चोट और दुर्घटनाओं का खतरा रहता है। ध्यान और प्राणायाम क्रोध-शमन के लिए लाभकारी हैं।",
    healthEn:
      "Mesha rules the head, so headaches, migraines, and eye strain are common. Excess energy raises the risk of injuries and accidents. Meditation and pranayama help calm the fiery temperament.",
    compatible: [4, 8, 2, 10],
    incompatible: [3, 9, 6],
    mantraHi: "ॐ क्रां क्रीं क्रौं सः भौमाय नमः",
    dates: "Mar 21 - Apr 19",
  },
  {
    id: 1,
    key: "vrishabha",
    symbol: "♉",
    emoji: "🐂",
    nameHi: "वृषभ",
    nameEn: "Taurus",
    lordHi: "शुक्र",
    lordEn: "Venus",
    element: "earth",
    elementHi: "पृथ्वी",
    quality: "स्थिर",
    luckyNumbers: [6, 2, 8],
    luckyColorsHi: ["सफ़ेद", "हरा", "गुलाबी"],
    luckyColorsEn: ["White", "Green", "Pink"],
    luckyDayHi: "शुक्रवार",
    luckyDayEn: "Friday",
    luckyGemHi: "हीरा",
    luckyGemEn: "Diamond",
    bodyPart: "चेहरा और गला",
    personalityHi:
      "वृषभ राशि के जातक शुक्र के प्रभाव से सौंदर्य, कला और सुख-सुविधाओं के प्रेमी होते हैं। ये अत्यंत धैर्यवान, स्थिर और भरोसेमंद होते हैं — एक बार जो ठान लें, उसे पूरा करके ही दम लेते हैं। भौतिक सुरक्षा और आर्थिक स्थिरता इनके जीवन की प्राथमिकता होती है। स्वभाव से शांत होते हैं पर जब क्रोध आता है तो वृषभ के समान अडिग हो जाते हैं। इनकी वफ़ादारी और व्यावहारिक बुद्धि इन्हें हर रिश्ते और कारोबार में मज़बूत बनाती है।",
    personalityEn:
      "Blessed by Shukra (Venus), Vrishabha natives love beauty, art, and life's comforts. They are extremely patient, stable, and dependable — once they commit, they see it through. Material security and financial stability are life priorities. Calm by nature, but when angered they become immovable like the bull. Their loyalty and practical wisdom make them a rock in every relationship and business.",
    strengthsHi: ["अटूट धैर्य", "विश्वसनीय और वफ़ादार", "व्यावहारिक और स्थिर बुद्धि", "कलात्मक रुचि", "आर्थिक प्रबंधन में निपुण"],
    strengthsEn: ["Unshakeable patience", "Reliable and loyal", "Practical and stable mind", "Artistic taste", "Excellent money management"],
    weaknessesHi: ["अत्यधिक ज़िद", "परिवर्तन से डर", "भौतिकता की ओर झुकाव", "आलस्य की प्रवृत्ति"],
    weaknessesEn: ["Extreme stubbornness", "Resistance to change", "Materialistic leanings", "Tendency toward laziness"],
    careerHi:
      "शुक्र की कृपा से वृषभ जातक बैंकिंग, फाइनेंस, रियल एस्टेट और ज्वेलरी व्यवसाय में खूब फलते-फूलते हैं। कला, संगीत, फैशन और खान-पान (होटल, रेस्टोरेंट) के क्षेत्र भी अनुकूल हैं। ये धीरे पर ठोस तरक्की करते हैं — रातोंरात सफलता के बजाय दीर्घकालिक संपत्ति बनाते हैं। स्थायी नौकरी और सुरक्षित निवेश इन्हें प्रिय हैं।",
    careerEn:
      "Shukra's grace makes Vrishabha natives flourish in banking, finance, real estate, and the jewellery trade. Art, music, fashion, and hospitality also suit them well. They progress slowly but solidly — building long-term wealth rather than chasing overnight success. They prefer stable jobs and safe investments.",
    loveHi:
      "प्रेम में वृषभ जातक गहरे, स्थायी और अत्यंत रोमांटिक होते हैं। ये जल्दी प्रेम में नहीं पड़ते, पर जब पड़ते हैं तो जीवनभर निभाते हैं। साथी से वफ़ादारी की पूरी अपेक्षा रखते हैं और धोखा कभी माफ़ नहीं करते। कन्या और मकर के साथ इनकी जोड़ी आदर्श मानी जाती है।",
    loveEn:
      "In love, Vrishabha natives are deep, steady, and intensely romantic. They don't fall in love quickly, but when they do, it lasts a lifetime. They expect complete loyalty and never forgive betrayal. Their ideal match is with Kanya and Makara.",
    healthHi:
      "गला, थायरॉइड और चेहरे से जुड़ी समस्याएं वृषभ जातकों में आम हैं। मीठे और स्वादिष्ट भोजन के शौक से वज़न बढ़ने की प्रवृत्ति रहती है। नियमित सैर और संतुलित आहार आवश्यक है।",
    healthEn:
      "Throat, thyroid, and facial issues are common for Vrishabha natives. Their love for rich food brings a tendency to gain weight. Regular walks and a balanced diet are essential.",
    compatible: [5, 9, 3, 11],
    incompatible: [4, 10, 0],
    mantraHi: "ॐ द्रां द्रीं द्रौं सः शुक्राय नमः",
    dates: "Apr 20 - May 20",
  },
  {
    id: 2,
    key: "mithuna",
    symbol: "♊",
    emoji: "👫",
    nameHi: "मिथुन",
    nameEn: "Gemini",
    lordHi: "बुध",
    lordEn: "Mercury",
    element: "air",
    elementHi: "वायु",
    quality: "द्विस्वभाव",
    luckyNumbers: [5, 3, 6],
    luckyColorsHi: ["हरा", "पीला", "हल्का नीला"],
    luckyColorsEn: ["Green", "Yellow", "Light Blue"],
    luckyDayHi: "बुधवार",
    luckyDayEn: "Wednesday",
    luckyGemHi: "पन्ना",
    luckyGemEn: "Emerald",
    bodyPart: "कंधे, हाथ और फेफड़े",
    personalityHi:
      "बुध के स्वामित्व वाली मिथुन राशि के जातक तीव्र बुद्धि और अद्भुत वाक्-कला के धनी होते हैं। ये जिज्ञासु स्वभाव के होते हैं — हर विषय में रुचि लेते हैं और बातचीत में किसी को भी मोह लेते हैं। द्विस्वभाव राशि होने से इनके भीतर दो व्यक्तित्व साथ चलते हैं, इसलिए मन बदलना इनकी प्रकृति है। नई जानकारी, यात्रा और सामाजिक मेलजोल इन्हें ऊर्जा देते हैं। ये जीवन को गंभीरता से कम, खेल की तरह ज़्यादा जीते हैं और अपनी हाज़िरजवाबी से महफ़िल की जान बनते हैं।",
    personalityEn:
      "Ruled by Budh (Mercury), Mithuna natives are gifted with sharp intellect and remarkable communication skills. Curious by nature, they take interest in everything and can charm anyone in conversation. Being a dual sign, two personalities live within them — changing their mind is in their nature. New information, travel, and social connection energize them. They treat life less as a burden and more as a game, and their wit makes them the life of every gathering.",
    strengthsHi: ["तीव्र बुद्धि और हाज़िरजवाबी", "उत्कृष्ट संवाद कौशल", "बहुमुखी प्रतिभा", "जिज्ञासु और सीखने को तत्पर", "हर माहौल में घुल-मिल जाना"],
    strengthsEn: ["Sharp intellect and wit", "Excellent communication", "Versatile talents", "Curious and eager to learn", "Adapts to any environment"],
    weaknessesHi: ["मन की चंचलता", "निर्णय में अस्थिरता", "गहराई की कमी", "एक साथ कई काम अधूरे"],
    weaknessesEn: ["Restless mind", "Indecisiveness", "Lack of depth", "Too many unfinished projects"],
    careerHi:
      "बुध की कृपा से मिथुन जातक लेखन, पत्रकारिता, मीडिया, मार्केटिंग और टीचिंग में चमकते हैं। आईटी, डेटा एनालिसिस और अनुवाद जैसे बौद्धिक क्षेत्र भी अत्यंत अनुकूल हैं। सेल्स और पब्लिक रिलेशंस में इनकी वाक्-कला कमाल करती है। एक ही तरह के दोहराव वाले काम से ये जल्दी ऊब जाते हैं, इसलिए विविधता वाला करियर चुनें।",
    careerEn:
      "Budh's blessing makes Mithuna natives shine in writing, journalism, media, marketing, and teaching. Intellectual fields like IT, data analysis, and translation also suit them. In sales and public relations their gift of speech works wonders. Repetitive work bores them quickly, so they should choose careers with variety.",
    loveHi:
      "मिथुन जातकों के लिए प्रेम पहले मानसिक जुड़ाव है — जो साथी बौद्धिक बातचीत न कर सके, वह इन्हें बांध नहीं सकता। ये रोमांस में चंचल और खिलंदड़े होते हैं। प्रतिबद्धता से थोड़ा घबराते हैं पर सही साथी मिलने पर अद्भुत जीवनसाथी बनते हैं। तुला और कुंभ से इनका मेल सर्वोत्तम है।",
    loveEn:
      "For Mithuna natives, love is first a mental connection — a partner who can't hold an intelligent conversation can't hold them. They are playful and flirtatious in romance. Commitment makes them nervous, but with the right partner they become wonderful companions. Best match: Tula and Kumbha.",
    healthHi:
      "फेफड़े, श्वास नली और नर्वस सिस्टम मिथुन के संवेदनशील अंग हैं। मानसिक बेचैनी से अनिद्रा हो सकती है। गहरी सांस के अभ्यास और डिजिटल स्क्रीन से दूरी लाभ देती है।",
    healthEn:
      "Lungs, respiratory tract, and the nervous system are sensitive areas. Mental restlessness can cause insomnia. Deep-breathing practice and reduced screen time bring relief.",
    compatible: [6, 10, 0, 4],
    incompatible: [11, 8, 5],
    mantraHi: "ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः",
    dates: "May 21 - Jun 20",
  },
  {
    id: 3,
    key: "karka",
    symbol: "♋",
    emoji: "🦀",
    nameHi: "कर्क",
    nameEn: "Cancer",
    lordHi: "चंद्र",
    lordEn: "Moon",
    element: "water",
    elementHi: "जल",
    quality: "चर",
    luckyNumbers: [2, 7, 9],
    luckyColorsHi: ["सफ़ेद", "चांदी", "हल्का नीला"],
    luckyColorsEn: ["White", "Silver", "Light Blue"],
    luckyDayHi: "सोमवार",
    luckyDayEn: "Monday",
    luckyGemHi: "मोती",
    luckyGemEn: "Pearl",
    bodyPart: "छाती और हृदय",
    personalityHi:
      "चंद्रमा के स्वामित्व वाली कर्क राशि के जातक भावनाओं के सागर होते हैं। ये अत्यंत संवेदनशील, ममतामयी और परिवार-प्रेमी होते हैं — घर और अपने लोग इनके जीवन का केंद्र हैं। इनकी स्मरण शक्ति और अंतर्ज्ञान अद्भुत होता है; सामने वाले का मन पढ़ लेते हैं। चंद्रमा की कलाओं की तरह इनका मूड भी घटता-बढ़ता रहता है। बाहर से कठोर कवच, पर भीतर से अत्यंत कोमल — जो इनके विश्वास का दायरा जीत लेता है, उसके लिए ये कुछ भी कर सकते हैं।",
    personalityEn:
      "Ruled by Chandra (Moon), Karka natives are oceans of emotion. Deeply sensitive, nurturing, and family-oriented — home and loved ones are the center of their world. Their memory and intuition are extraordinary; they can read others' minds. Like the Moon's phases, their moods wax and wane. A hard shell outside but tender within — for those who earn their trust, they will do anything.",
    strengthsHi: ["गहरी संवेदनशीलता और ममता", "तीव्र अंतर्ज्ञान", "परिवार के प्रति समर्पण", "अद्भुत स्मरण शक्ति", "दूसरों की देखभाल की क्षमता"],
    strengthsEn: ["Deep empathy and nurturing", "Powerful intuition", "Devotion to family", "Remarkable memory", "Natural caregiver"],
    weaknessesHi: ["मूड का उतार-चढ़ाव", "अत्यधिक भावुकता", "पुरानी बातें पकड़े रहना", "असुरक्षा की भावना"],
    weaknessesEn: ["Mood swings", "Over-emotional", "Holding onto the past", "Feelings of insecurity"],
    careerHi:
      "कर्क जातक देखभाल और पोषण वाले क्षेत्रों में सर्वश्रेष्ठ हैं — नर्सिंग, चिकित्सा, मनोविज्ञान, शिक्षा और सामाजिक कार्य। होटल, रेस्टोरेंट और खान-पान का व्यवसाय (अन्नपूर्णा का आशीर्वाद) भी अनुकूल है। रियल एस्टेट और गृह-सज्जा में भी सफलता मिलती है। इतिहास और पुरातत्व जैसे अतीत से जुड़े क्षेत्र इन्हें आकर्षित करते हैं।",
    careerEn:
      "Karka natives excel in caring professions — nursing, medicine, psychology, teaching, and social work. Hospitality and the food business carry Annapurna's blessing for them. Real estate and home décor also bring success. Fields tied to the past, like history and archaeology, attract them deeply.",
    loveHi:
      "प्रेम में कर्क जातक संपूर्ण समर्पण करते हैं — साथी की देखभाल इनके लिए पूजा के समान है। ये भावनात्मक सुरक्षा चाहते हैं और बदले में अटूट वफ़ादारी देते हैं। छोटी सी उपेक्षा भी इन्हें गहरा आघात पहुंचाती है। वृश्चिक और मीन के साथ इनका हृदय-मेल सर्वोत्तम है।",
    loveEn:
      "In love, Karka natives surrender completely — caring for their partner is sacred to them. They seek emotional security and give unwavering loyalty in return. Even small neglect wounds them deeply. Their hearts align best with Vrishchika and Meena.",
    healthHi:
      "छाती, पेट और पाचन तंत्र कर्क के संवेदनशील अंग हैं। भावनात्मक तनाव सीधे पेट पर असर डालता है। नियमित दिनचर्या और जल के समीप समय बिताना मन को शांत करता है।",
    healthEn:
      "Chest, stomach, and digestion are sensitive areas. Emotional stress directly affects the gut. A steady routine and time near water calm the mind.",
    compatible: [7, 11, 1, 5],
    incompatible: [0, 6, 10],
    mantraHi: "ॐ श्रां श्रीं श्रौं सः चन्द्राय नमः",
    dates: "Jun 21 - Jul 22",
  },
  {
    id: 4,
    key: "simha",
    symbol: "♌",
    emoji: "🦁",
    nameHi: "सिंह",
    nameEn: "Leo",
    lordHi: "सूर्य",
    lordEn: "Sun",
    element: "fire",
    elementHi: "अग्नि",
    quality: "स्थिर",
    luckyNumbers: [1, 4, 9],
    luckyColorsHi: ["सुनहरा", "नारंगी", "लाल"],
    luckyColorsEn: ["Gold", "Orange", "Red"],
    luckyDayHi: "रविवार",
    luckyDayEn: "Sunday",
    luckyGemHi: "माणिक",
    luckyGemEn: "Ruby",
    bodyPart: "हृदय और पीठ",
    personalityHi:
      "सूर्य के स्वामित्व वाली सिंह राशि के जातक जन्म से राजसी होते हैं। आत्मविश्वास, गरिमा और तेज इनके व्यक्तित्व से झलकता है — ये जहां जाते हैं, ध्यान का केंद्र बन जाते हैं। उदार हृदय के स्वामी होते हैं और अपने प्रियजनों की रक्षा सिंह की तरह करते हैं। सम्मान इनके लिए प्राणों से बढ़कर है; अपमान कभी नहीं भूलते। नेतृत्व इनके रक्त में है — ये अनुयायी नहीं, राजा बनने के लिए जन्मे हैं।",
    personalityEn:
      "Ruled by Surya (Sun), Simha natives are born royal. Confidence, dignity, and radiance shine through their personality — wherever they go, they become the center of attention. Generous-hearted, they protect their loved ones like a lion. Honor matters more than life itself; they never forget an insult. Leadership runs in their blood — they were born to rule, not to follow.",
    strengthsHi: ["राजसी आत्मविश्वास", "उदारता और बड़ा दिल", "प्रबल नेतृत्व", "वफ़ादारी और रक्षा-भाव", "रचनात्मक प्रतिभा"],
    strengthsEn: ["Royal confidence", "Generosity and big heart", "Strong leadership", "Loyalty and protectiveness", "Creative talent"],
    weaknessesHi: ["अहंकार की प्रवृत्ति", "प्रशंसा की अत्यधिक चाह", "आलोचना सहन न कर पाना", "दिखावे का शौक"],
    weaknessesEn: ["Tendency toward ego", "Craving for praise", "Cannot tolerate criticism", "Love of show and grandeur"],
    careerHi:
      "सूर्य की ऊर्जा सिंह जातकों को सरकारी सेवा, प्रशासन, राजनीति और उच्च प्रबंधन में सफलता देती है। फिल्म, थिएटर, फैशन और मनोरंजन जगत — जहां स्पॉटलाइट हो — वहां ये चमकते हैं। ये उत्कृष्ट सीईओ, डायरेक्टर और संस्थापक बनते हैं। ज्वेलरी और लग्ज़री ब्रांड्स का व्यवसाय भी अनुकूल है।",
    careerEn:
      "Surya's energy brings Simha natives success in government service, administration, politics, and senior management. They shine wherever the spotlight is — film, theatre, fashion, entertainment. They make excellent CEOs, directors, and founders. Jewellery and luxury businesses also favor them.",
    loveHi:
      "प्रेम में सिंह जातक भव्य और नाटकीय होते हैं — साथी को रानी या राजा की तरह रखते हैं। ये पूर्ण समर्पण और प्रशंसा चाहते हैं। इनका प्रेम गर्म धूप की तरह है — जो इसमें रहता है, वह खिल उठता है। मेष और धनु के साथ इनकी जोड़ी राजसी मानी जाती है।",
    loveEn:
      "In love, Simha natives are grand and dramatic — they treat their partner like royalty. They want complete devotion and admiration. Their love is like warm sunshine — whoever lives in it, blossoms. Their royal match is with Mesha and Dhanu.",
    healthHi:
      "हृदय, रीढ़ और पीठ सिंह के संवेदनशील अंग हैं। उच्च रक्तचाप का ध्यान रखें। नियमित व्यायाम और सूर्य नमस्कार इनके लिए अमृत समान है।",
    healthEn:
      "Heart, spine, and back are sensitive areas. Watch for high blood pressure. Regular exercise and Surya Namaskar are like nectar for them.",
    compatible: [0, 8, 2, 6],
    incompatible: [1, 7, 10],
    mantraHi: "ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः",
    dates: "Jul 23 - Aug 22",
  },
  {
    id: 5,
    key: "kanya",
    symbol: "♍",
    emoji: "👧",
    nameHi: "कन्या",
    nameEn: "Virgo",
    lordHi: "बुध",
    lordEn: "Mercury",
    element: "earth",
    elementHi: "पृथ्वी",
    quality: "द्विस्वभाव",
    luckyNumbers: [5, 6, 2],
    luckyColorsHi: ["हरा", "सफ़ेद", "भूरा"],
    luckyColorsEn: ["Green", "White", "Brown"],
    luckyDayHi: "बुधवार",
    luckyDayEn: "Wednesday",
    luckyGemHi: "पन्ना",
    luckyGemEn: "Emerald",
    bodyPart: "आंत और पाचन तंत्र",
    personalityHi:
      "बुध के स्वामित्व वाली कन्या राशि के जातक विश्लेषण और पूर्णता के साधक होते हैं। हर काम में बारीकी, व्यवस्था और शुद्धता इनकी पहचान है — जो काम ये करते हैं, उसमें त्रुटि ढूंढना कठिन है। सेवा-भाव इनके स्वभाव का मूल है; दूसरों की मदद कर ये सच्चा सुख पाते हैं। बुद्धि तीक्ष्ण और व्यावहारिक होती है, पर अत्यधिक सोच-विचार से चिंता भी घेर लेती है। विनम्र और शालीन व्यक्तित्व के पीछे एक अत्यंत सक्षम और मेहनती इंसान छिपा होता है।",
    personalityEn:
      "Ruled by Budh (Mercury), Kanya natives are seekers of analysis and perfection. Precision, order, and purity define everything they do — finding fault in their work is nearly impossible. Service is the core of their nature; helping others brings them true joy. Their intellect is sharp and practical, though overthinking invites anxiety. Behind a modest, graceful exterior lives an immensely capable and hardworking soul.",
    strengthsHi: ["सूक्ष्म विश्लेषण क्षमता", "पूर्णता की चाह", "सेवा-भाव और विनम्रता", "व्यावहारिक बुद्धि", "अनुशासन और मेहनत"],
    strengthsEn: ["Keen analytical mind", "Pursuit of perfection", "Service-minded and humble", "Practical intelligence", "Discipline and hard work"],
    weaknessesHi: ["अत्यधिक आलोचनात्मक दृष्टि", "चिंता और अति-विचार", "छोटी बातों में उलझना", "स्वयं पर अधिक कठोरता"],
    weaknessesEn: ["Overly critical eye", "Worry and overthinking", "Getting lost in details", "Too hard on themselves"],
    careerHi:
      "कन्या जातक चिकित्सा, फार्मेसी, लेखा, ऑडिट और रिसर्च जैसे सूक्ष्मता वाले क्षेत्रों में अद्वितीय हैं। डेटा एनालिसिस, क्वालिटी कंट्रोल और एडिटिंग इनके स्वभाव से मेल खाते हैं। पोषण, आयुर्वेद और स्वास्थ्य सेवाएं भी अत्यंत अनुकूल हैं। ये किसी भी संगठन की रीढ़ बनते हैं — भरोसेमंद और सटीक।",
    careerEn:
      "Kanya natives are unmatched in detail-driven fields — medicine, pharmacy, accounting, audit, and research. Data analysis, quality control, and editing match their nature. Nutrition, Ayurveda, and healthcare also suit them well. They become the backbone of any organization — reliable and precise.",
    loveHi:
      "प्रेम में कन्या जातक शब्दों से कम, सेवा से अधिक प्रेम जताते हैं — साथी की छोटी-छोटी ज़रूरतों का ध्यान रखना इनका प्रेम-पत्र है। ये धीरे खुलते हैं पर गहरे जुड़ते हैं। साथी की आलोचना करने की आदत पर संयम ज़रूरी है। वृषभ और मकर इनके आदर्श साथी हैं।",
    loveEn:
      "In love, Kanya natives express through acts of service rather than words — caring for their partner's smallest needs is their love letter. They open slowly but bond deeply. They must restrain the habit of criticizing their partner. Vrishabha and Makara are their ideal companions.",
    healthHi:
      "पाचन तंत्र और आंतें कन्या के संवेदनशील अंग हैं। चिंता का सीधा असर पेट पर पड़ता है। सात्विक भोजन और नियमित योग पाचन व मन दोनों को संतुलित रखते हैं।",
    healthEn:
      "The digestive system and intestines are sensitive areas. Anxiety directly affects the gut. Sattvic food and regular yoga balance both digestion and mind.",
    compatible: [1, 9, 3, 7],
    incompatible: [2, 8, 0],
    mantraHi: "ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः",
    dates: "Aug 23 - Sep 22",
  },
  {
    id: 6,
    key: "tula",
    symbol: "♎",
    emoji: "⚖️",
    nameHi: "तुला",
    nameEn: "Libra",
    lordHi: "शुक्र",
    lordEn: "Venus",
    element: "air",
    elementHi: "वायु",
    quality: "चर",
    luckyNumbers: [6, 5, 9],
    luckyColorsHi: ["सफ़ेद", "हल्का नीला", "गुलाबी"],
    luckyColorsEn: ["White", "Light Blue", "Pink"],
    luckyDayHi: "शुक्रवार",
    luckyDayEn: "Friday",
    luckyGemHi: "हीरा",
    luckyGemEn: "Diamond",
    bodyPart: "कमर और गुर्दे",
    personalityHi:
      "शुक्र के स्वामित्व वाली तुला राशि के जातक संतुलन, न्याय और सौंदर्य के उपासक होते हैं। ये स्वभाव से कूटनीतिज्ञ हैं — हर विवाद में बीच का रास्ता निकालना इन्हें आता है। सामाजिकता इनके रक्त में है; अकेलापन इन्हें सबसे अधिक कष्ट देता है। कला, संगीत और सुंदर वस्तुओं के प्रति गहरा आकर्षण रहता है। हर पक्ष को तौलने की आदत से निर्णय लेने में देर होती है, पर जब निर्णय लेते हैं तो वह न्यायपूर्ण होता है।",
    personalityEn:
      "Ruled by Shukra (Venus), Tula natives worship balance, justice, and beauty. Natural diplomats — they can find middle ground in any conflict. Social connection runs in their blood; loneliness pains them most. They feel a deep pull toward art, music, and beautiful things. Their habit of weighing every side delays decisions, but when made, those decisions are fair.",
    strengthsHi: ["न्यायप्रिय और निष्पक्ष", "कूटनीति और मध्यस्थता", "सामाजिक आकर्षण", "कलात्मक सौंदर्यबोध", "शांतिप्रिय स्वभाव"],
    strengthsEn: ["Fair and just", "Diplomacy and mediation", "Social charm", "Artistic aesthetic sense", "Peace-loving nature"],
    weaknessesHi: ["निर्णय में अनिर्णय", "दूसरों को खुश रखने की अति", "टकराव से बचने की प्रवृत्ति", "दिखावटी संतुलन"],
    weaknessesEn: ["Chronic indecision", "People-pleasing", "Conflict avoidance", "Surface-level harmony"],
    careerHi:
      "तुला जातक कानून, न्यायपालिका और मध्यस्थता के क्षेत्र में जन्मजात प्रतिभाशाली हैं। फैशन, इंटीरियर डिज़ाइन, ब्यूटी और इवेंट मैनेजमेंट में शुक्र की कृपा बरसती है। डिप्लोमेसी, एचआर और काउंसलिंग भी अनुकूल हैं। साझेदारी के व्यवसाय इनके लिए विशेष शुभ माने जाते हैं।",
    careerEn:
      "Tula natives have inborn talent for law, the judiciary, and mediation. Shukra showers grace on them in fashion, interior design, beauty, and event management. Diplomacy, HR, and counselling also suit them. Partnership ventures are considered especially auspicious for them.",
    loveHi:
      "तुला जातकों के लिए प्रेम जीवन का केंद्रीय अनुभव है — ये साझेदारी के लिए ही बने हैं। रोमांस में परिष्कृत, विचारशील और अत्यंत आकर्षक होते हैं। रिश्ते में बराबरी और सामंजस्य इनकी पहली शर्त है। मिथुन और कुंभ के साथ इनका तालमेल अद्भुत रहता है।",
    loveEn:
      "For Tula natives, love is life's central experience — they are made for partnership. In romance they are refined, thoughtful, and deeply charming. Equality and harmony are their first conditions in a relationship. Their chemistry with Mithuna and Kumbha is wonderful.",
    healthHi:
      "गुर्दे, कमर और त्वचा तुला के संवेदनशील अंग हैं। पानी अधिक पिएं और मीठे का सेवन सीमित रखें। मानसिक संतुलन के लिए संगीत और प्रकृति का सान्निध्य लाभकारी है।",
    healthEn:
      "Kidneys, lower back, and skin are sensitive areas. Drink plenty of water and limit sweets. Music and time in nature restore their mental balance.",
    compatible: [2, 10, 4, 8],
    incompatible: [3, 9, 11],
    mantraHi: "ॐ द्रां द्रीं द्रौं सः शुक्राय नमः",
    dates: "Sep 23 - Oct 22",
  },
  {
    id: 7,
    key: "vrishchika",
    symbol: "♏",
    emoji: "🦂",
    nameHi: "वृश्चिक",
    nameEn: "Scorpio",
    lordHi: "मंगल",
    lordEn: "Mars",
    element: "water",
    elementHi: "जल",
    quality: "स्थिर",
    luckyNumbers: [9, 1, 4],
    luckyColorsHi: ["लाल", "मैरून", "गहरा लाल"],
    luckyColorsEn: ["Red", "Maroon", "Crimson"],
    luckyDayHi: "मंगलवार",
    luckyDayEn: "Tuesday",
    luckyGemHi: "मूंगा",
    luckyGemEn: "Red Coral",
    bodyPart: "गुप्तांग और मूत्राशय",
    personalityHi:
      "मंगल के स्वामित्व वाली वृश्चिक राशि के जातक रहस्य, गहराई और तीव्रता के प्रतीक हैं। इनकी दृष्टि भेदक होती है — सतह के नीचे छिपा सच ये तुरंत भांप लेते हैं। इच्छाशक्ति इतनी प्रबल कि राख से भी उठ खड़े होते हैं; इसीलिए इन्हें फीनिक्स की राशि भी कहते हैं। भावनाएं गहरी रखते हैं पर प्रकट कम करते हैं — इनके मन की थाह पाना लगभग असंभव है। वफ़ादारी निभाते हैं तो अंत तक, और धोखे का उत्तर भी कभी नहीं भूलते।",
    personalityEn:
      "Ruled by Mangal (Mars), Vrishchika natives embody mystery, depth, and intensity. Their gaze is penetrating — they instantly sense the truth hidden beneath the surface. Their willpower is so fierce they rise even from ashes — which is why this is called the phoenix sign. They feel deeply but reveal little; fathoming their mind is nearly impossible. Their loyalty lasts to the end, and they never forget betrayal.",
    strengthsHi: ["अदम्य इच्छाशक्ति", "गहरी अंतर्दृष्टि", "अटूट वफ़ादारी", "संकट में अविचल", "रहस्यों को समझने की क्षमता"],
    strengthsEn: ["Indomitable willpower", "Deep insight", "Unbreakable loyalty", "Calm in crisis", "Gift for uncovering secrets"],
    weaknessesHi: ["ईर्ष्या और अधिकार-भाव", "बदले की भावना", "अत्यधिक गोपनीयता", "क्षमा करने में कठिनाई"],
    weaknessesEn: ["Jealousy and possessiveness", "Vengefulness", "Excessive secrecy", "Difficulty forgiving"],
    careerHi:
      "वृश्चिक जातक रिसर्च, जांच-पड़ताल, खुफिया विभाग और फोरेंसिक जैसे गहराई वाले क्षेत्रों में अद्वितीय हैं। सर्जरी, मनोविज्ञान और ऑकल्ट साइंस (ज्योतिष, तंत्र) इनके स्वभाव से मेल खाते हैं। बीमा, टैक्स और दूसरों के धन के प्रबंधन में भी सफल होते हैं। संकट प्रबंधन में इनका कोई सानी नहीं।",
    careerEn:
      "Vrishchika natives are unmatched in depth-oriented fields — research, investigation, intelligence, and forensics. Surgery, psychology, and occult sciences (astrology, tantra) match their nature. They also succeed in insurance, taxation, and managing others' wealth. In crisis management they have no equal.",
    loveHi:
      "वृश्चिक का प्रेम सागर जितना गहरा और अग्नि जितना तीव्र होता है — ये आधा-अधूरा प्रेम जानते ही नहीं। साथी से संपूर्ण समर्पण और पारदर्शिता चाहते हैं। ईर्ष्या इनके प्रेम की परछाई है, इस पर संयम आवश्यक है। कर्क और मीन के साथ इनका मेल आत्मिक स्तर का होता है।",
    loveEn:
      "Vrishchika's love is as deep as the ocean and as intense as fire — half-hearted love is foreign to them. They demand complete devotion and transparency from a partner. Jealousy shadows their love and needs restraint. With Karka and Meena, their bond reaches the soul level.",
    healthHi:
      "प्रजनन अंग और मूत्र तंत्र वृश्चिक के संवेदनशील क्षेत्र हैं। दबी हुई भावनाएं स्वास्थ्य पर असर डालती हैं। नियमित व्यायाम और भावनाओं की स्वस्थ अभिव्यक्ति ज़रूरी है।",
    healthEn:
      "Reproductive organs and the urinary system are sensitive areas. Suppressed emotions take a toll on health. Regular exercise and healthy emotional expression are essential.",
    compatible: [3, 11, 5, 9],
    incompatible: [4, 0, 2],
    mantraHi: "ॐ क्रां क्रीं क्रौं सः भौमाय नमः",
    dates: "Oct 23 - Nov 21",
  },
  {
    id: 8,
    key: "dhanu",
    symbol: "♐",
    emoji: "🏹",
    nameHi: "धनु",
    nameEn: "Sagittarius",
    lordHi: "गुरु",
    lordEn: "Jupiter",
    element: "fire",
    elementHi: "अग्नि",
    quality: "द्विस्वभाव",
    luckyNumbers: [3, 9, 6],
    luckyColorsHi: ["पीला", "केसरिया", "सुनहरा"],
    luckyColorsEn: ["Yellow", "Saffron", "Gold"],
    luckyDayHi: "गुरुवार",
    luckyDayEn: "Thursday",
    luckyGemHi: "पुखराज",
    luckyGemEn: "Yellow Sapphire",
    bodyPart: "जांघें और कूल्हे",
    personalityHi:
      "देवगुरु बृहस्पति के स्वामित्व वाली धनु राशि के जातक ज्ञान, धर्म और स्वतंत्रता के प्रेमी होते हैं। ये जन्मजात दार्शनिक हैं — जीवन के बड़े प्रश्नों के उत्तर खोजना इनका स्वभाव है। आशावाद इनकी सबसे बड़ी पूंजी है; कठिन से कठिन समय में भी इनका विश्वास नहीं डगमगाता। यात्रा, नई संस्कृतियां और खुला आकाश इन्हें जीवित रखते हैं। सच बोलने में इतने स्पष्ट कि कभी-कभी कड़वे लग जाते हैं, पर इनका हृदय सदा शुद्ध रहता है।",
    personalityEn:
      "Ruled by Guru (Jupiter), the teacher of the gods, Dhanu natives love wisdom, dharma, and freedom. Born philosophers — seeking answers to life's big questions is their nature. Optimism is their greatest wealth; even in the hardest times their faith never wavers. Travel, new cultures, and open skies keep them alive. So blunt in truth-telling that they sometimes sting, but their heart remains forever pure.",
    strengthsHi: ["अटूट आशावाद", "दार्शनिक और ज्ञानी", "स्पष्टवादी और ईमानदार", "साहसिक और स्वतंत्र", "उदार और धर्मपरायण"],
    strengthsEn: ["Unshakeable optimism", "Philosophical wisdom", "Honest and direct", "Adventurous and free", "Generous and righteous"],
    weaknessesHi: ["अति-स्पष्टवादिता से ठेस पहुंचाना", "बंधन से घबराना", "अति-आत्मविश्वास", "वादे अधिक, निभाना कम"],
    weaknessesEn: ["Bluntness that wounds", "Fear of being tied down", "Overconfidence", "Promising more than delivering"],
    careerHi:
      "गुरु की कृपा से धनु जातक शिक्षा, धर्म, कानून और दर्शन के क्षेत्र में महान बनते हैं — ये जन्मजात गुरु, प्रोफेसर और प्रेरक वक्ता हैं। ट्रैवल, टूरिज़्म और विदेश से जुड़े काम विशेष शुभ हैं। प्रकाशन, लेखन और अंतर्राष्ट्रीय व्यापार में भी सफलता मिलती है। खेल और एडवेंचर से जुड़े करियर भी अनुकूल हैं।",
    careerEn:
      "Guru's grace makes Dhanu natives great in education, religion, law, and philosophy — born teachers, professors, and motivational speakers. Travel, tourism, and foreign-linked work are especially auspicious. Publishing, writing, and international trade also bring success, as do sports and adventure careers.",
    loveHi:
      "प्रेम में धनु जातक हंसमुख, उत्साही और बेहद ईमानदार साथी होते हैं। इन्हें ऐसा साथी चाहिए जो जीवन-यात्रा में बराबर का सहयात्री बने — बंधन नहीं, साथ। स्वतंत्रता का सम्मान करने वाला साथी ही इन्हें जीवनभर बांध सकता है। मेष और सिंह के साथ इनकी जोड़ी आदर्श है।",
    loveEn:
      "In love, Dhanu natives are cheerful, enthusiastic, and remarkably honest partners. They need a fellow traveler in life's journey — companionship, not captivity. Only a partner who respects their freedom can hold them for life. Their ideal match is Mesha and Simha.",
    healthHi:
      "जांघें, कूल्हे और लीवर धनु के संवेदनशील अंग हैं। अति-भोग से लीवर और वज़न की समस्या हो सकती है। नियमित खेल-कूद और बाहरी गतिविधियां इनके लिए सर्वोत्तम औषधि हैं।",
    healthEn:
      "Thighs, hips, and the liver are sensitive areas. Overindulgence can cause liver and weight issues. Regular sports and outdoor activity are their best medicine.",
    compatible: [0, 4, 6, 10],
    incompatible: [5, 11, 2],
    mantraHi: "ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः",
    dates: "Nov 22 - Dec 21",
  },
  {
    id: 9,
    key: "makara",
    symbol: "♑",
    emoji: "🐊",
    nameHi: "मकर",
    nameEn: "Capricorn",
    lordHi: "शनि",
    lordEn: "Saturn",
    element: "earth",
    elementHi: "पृथ्वी",
    quality: "चर",
    luckyNumbers: [8, 6, 9],
    luckyColorsHi: ["काला", "गहरा नीला", "भूरा"],
    luckyColorsEn: ["Black", "Dark Blue", "Brown"],
    luckyDayHi: "शनिवार",
    luckyDayEn: "Saturday",
    luckyGemHi: "नीलम",
    luckyGemEn: "Blue Sapphire",
    bodyPart: "घुटने और हड्डियां",
    personalityHi:
      "न्यायाधीश शनि के स्वामित्व वाली मकर राशि के जातक अनुशासन, धैर्य और कर्मठता की प्रतिमूर्ति होते हैं। ये पर्वत चढ़ने वाले हैं — धीमे चलते हैं पर शिखर तक अवश्य पहुंचते हैं। ज़िम्मेदारी का बोध इनमें बचपन से होता है; कई बार उम्र से पहले ही परिपक्व हो जाते हैं। भावनाओं का प्रदर्शन कम करते हैं पर भीतर गहरी निष्ठा रखते हैं। समय इनका सबसे बड़ा मित्र है — जैसे-जैसे उम्र बढ़ती है, शनि इन्हें उत्तरोत्तर फल देता है।",
    personalityEn:
      "Ruled by Shani (Saturn), the great judge, Makara natives embody discipline, patience, and tireless work. They are mountain climbers — slow but certain to reach the summit. A sense of responsibility comes to them in childhood; they often mature before their age. They show little emotion outwardly but hold deep devotion within. Time is their greatest ally — as they age, Shani rewards them ever more generously.",
    strengthsHi: ["लोहे जैसा अनुशासन", "अद्भुत धैर्य और दृढ़ता", "व्यावहारिक यथार्थवाद", "ज़िम्मेदारी निभाने की क्षमता", "दीर्घकालिक योजना"],
    strengthsEn: ["Iron discipline", "Remarkable patience and persistence", "Practical realism", "Strong sense of duty", "Long-term planning"],
    weaknessesHi: ["अत्यधिक गंभीरता", "निराशावाद की प्रवृत्ति", "भावनाओं को दबाना", "काम को ही जीवन मान लेना"],
    weaknessesEn: ["Excessive seriousness", "Pessimistic streak", "Suppressing emotions", "Workaholism"],
    careerHi:
      "शनि की कृपा से मकर जातक प्रशासन, सिविल सेवा, न्यायपालिका और बड़े संगठनों के प्रबंधन में शिखर छूते हैं। निर्माण, खनन, रियल एस्टेट और भारी उद्योग इनके पारंपरिक क्षेत्र हैं। ये उत्कृष्ट सीएफओ, ऑडिटर और प्रोजेक्ट मैनेजर बनते हैं। धीमी पर निरंतर पदोन्नति इनकी नियति है — 35 के बाद का समय स्वर्णिम होता है।",
    careerEn:
      "Shani's grace takes Makara natives to the top in administration, civil services, judiciary, and large-organization management. Construction, mining, real estate, and heavy industry are their traditional domains. They make excellent CFOs, auditors, and project managers. Slow but steady rise is their destiny — life after 35 turns golden.",
    loveHi:
      "प्रेम में मकर जातक गंभीर, स्थायी और परंपरा-प्रिय होते हैं — फ्लर्टिंग इनके स्वभाव में नहीं। ये देर से खुलते हैं पर जब वचन देते हैं तो पत्थर की लकीर होता है। साथी को सुरक्षा और स्थिरता देना इनका प्रेम-प्रदर्शन है। वृषभ और कन्या के साथ इनका जीवन सुखमय रहता है।",
    loveEn:
      "In love, Makara natives are serious, steadfast, and traditional — flirting is not in their nature. They open up late, but their word, once given, is carved in stone. Providing security and stability is how they express love. Life with Vrishabha and Kanya is most harmonious.",
    healthHi:
      "घुटने, हड्डियां, जोड़ और दांत मकर के संवेदनशील अंग हैं। ठंड और गठिया से बचाव ज़रूरी है। कैल्शियम युक्त आहार और नियमित सैर लंबी आयु का रहस्य है।",
    healthEn:
      "Knees, bones, joints, and teeth are sensitive areas. Protection from cold and arthritis is important. Calcium-rich food and regular walks are the secret to their long life.",
    compatible: [1, 5, 7, 11],
    incompatible: [0, 6, 4],
    mantraHi: "ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः",
    dates: "Dec 22 - Jan 19",
  },
  {
    id: 10,
    key: "kumbha",
    symbol: "♒",
    emoji: "🏺",
    nameHi: "कुंभ",
    nameEn: "Aquarius",
    lordHi: "शनि",
    lordEn: "Saturn",
    element: "air",
    elementHi: "वायु",
    quality: "स्थिर",
    luckyNumbers: [8, 4, 6],
    luckyColorsHi: ["नीला", "काला", "बैंगनी"],
    luckyColorsEn: ["Blue", "Black", "Purple"],
    luckyDayHi: "शनिवार",
    luckyDayEn: "Saturday",
    luckyGemHi: "नीलम",
    luckyGemEn: "Blue Sapphire",
    bodyPart: "पिंडली और टखने",
    personalityHi:
      "शनि के स्वामित्व वाली कुंभ राशि के जातक युग से आगे की सोच रखने वाले विचारक होते हैं। मानवता का कल्याण इनके हृदय के सबसे करीब है — ये व्यक्ति से अधिक समाज के लिए जीते हैं। परंपरा को प्रश्न करना और नए रास्ते बनाना इनका स्वभाव है। मित्रता निभाने में इनका कोई सानी नहीं, पर भावनात्मक दूरी बनाए रखते हैं। विज्ञान, तकनीक और नवाचार में इनकी बुद्धि चमत्कार करती है — ये भविष्य देखने वाली राशि है।",
    personalityEn:
      "Ruled by Shani (Saturn), Kumbha natives are thinkers ahead of their time. Humanity's welfare lies closest to their heart — they live more for society than for self. Questioning tradition and forging new paths is their nature. As friends they have no equal, yet they maintain emotional distance. In science, technology, and innovation their mind works wonders — this is the sign that sees the future.",
    strengthsHi: ["मौलिक और दूरदर्शी सोच", "मानवता-प्रेम", "सच्ची मित्रता", "बौद्धिक स्वतंत्रता", "नवाचार की क्षमता"],
    strengthsEn: ["Original, visionary thinking", "Humanitarian spirit", "True friendship", "Intellectual independence", "Gift for innovation"],
    weaknessesHi: ["भावनात्मक दूरी", "ज़िद्दी वैचारिकता", "अव्यावहारिक आदर्शवाद", "अप्रत्याशित व्यवहार"],
    weaknessesEn: ["Emotional detachment", "Ideological stubbornness", "Impractical idealism", "Unpredictable behavior"],
    careerHi:
      "कुंभ जातक टेक्नोलॉजी, साइंस, रिसर्च और इनोवेशन के क्षेत्र में युगपुरुष बनते हैं। सामाजिक कार्य, एनजीओ और जन-आंदोलन इनके आदर्शवाद को दिशा देते हैं। एस्ट्रोनॉमी, ज्योतिष, डेटा साइंस और एविएशन भी अनुकूल हैं। ये परंपरागत नौकरी से अधिक मिशन वाले काम में संतुष्ट रहते हैं।",
    careerEn:
      "Kumbha natives become pioneers in technology, science, research, and innovation. Social work, NGOs, and mass movements give direction to their idealism. Astronomy, astrology, data science, and aviation also suit them. They find more satisfaction in mission-driven work than conventional jobs.",
    loveHi:
      "प्रेम में कुंभ जातक पहले मित्र बनते हैं, फिर प्रेमी — दोस्ती के बिना इनका प्रेम अधूरा है। ये साथी को पूरी स्वतंत्रता देते हैं और स्वयं भी वही चाहते हैं। भावुक प्रदर्शन कम करते हैं पर निष्ठा अटल रखते हैं। मिथुन और तुला इनके सर्वश्रेष्ठ साथी हैं।",
    loveEn:
      "In love, Kumbha natives become friends first, lovers second — without friendship their love is incomplete. They give their partner full freedom and expect the same. They show little sentiment but their loyalty is absolute. Mithuna and Tula are their finest companions.",
    healthHi:
      "पिंडली, टखने और रक्त-संचार कुंभ के संवेदनशील क्षेत्र हैं। लंबे समय बैठने से बचें; नसों की समस्या हो सकती है। नियमित स्ट्रेचिंग और पैदल चलना अत्यंत लाभकारी है।",
    healthEn:
      "Calves, ankles, and blood circulation are sensitive areas. Avoid sitting for long stretches; varicose issues can develop. Regular stretching and walking are highly beneficial.",
    compatible: [2, 6, 0, 8],
    incompatible: [3, 1, 4],
    mantraHi: "ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः",
    dates: "Jan 20 - Feb 18",
  },
  {
    id: 11,
    key: "meena",
    symbol: "♓",
    emoji: "🐟",
    nameHi: "मीन",
    nameEn: "Pisces",
    lordHi: "गुरु",
    lordEn: "Jupiter",
    element: "water",
    elementHi: "जल",
    quality: "द्विस्वभाव",
    luckyNumbers: [3, 7, 9],
    luckyColorsHi: ["पीला", "समुद्री हरा", "सफ़ेद"],
    luckyColorsEn: ["Yellow", "Sea Green", "White"],
    luckyDayHi: "गुरुवार",
    luckyDayEn: "Thursday",
    luckyGemHi: "पुखराज",
    luckyGemEn: "Yellow Sapphire",
    bodyPart: "पैर और तलवे",
    personalityHi:
      "गुरु के स्वामित्व वाली मीन राशि कालपुरुष की अंतिम राशि है — इसमें सभी ग्यारह राशियों का सार समाहित है। इसके जातक करुणा, कल्पना और आध्यात्म के सागर होते हैं। दूसरों का दुख ये अपना दुख मानते हैं — इनकी संवेदनशीलता इन्हें जन्मजात उपचारक बनाती है। कला, संगीत और स्वप्नों की दुनिया में ये सहज विचरते हैं। भौतिक जगत की कठोरता से कभी-कभी पलायन चाहते हैं, पर इनकी आत्मा का जुड़ाव परमात्मा से सबसे गहरा माना जाता है।",
    personalityEn:
      "Ruled by Guru (Jupiter), Meena is the final sign — containing the essence of all eleven before it. Its natives are oceans of compassion, imagination, and spirituality. They feel others' pain as their own — this sensitivity makes them born healers. They move effortlessly through worlds of art, music, and dreams. They sometimes seek escape from the harshness of the material world, but their soul's connection to the divine is considered the deepest of all.",
    strengthsHi: ["असीम करुणा", "कलात्मक कल्पनाशीलता", "आध्यात्मिक गहराई", "त्याग और सेवा-भाव", "तीव्र अंतर्ज्ञान"],
    strengthsEn: ["Boundless compassion", "Artistic imagination", "Spiritual depth", "Selflessness and service", "Strong intuition"],
    weaknessesHi: ["यथार्थ से पलायन", "अति-भावुकता", "सीमाएं तय न कर पाना", "निर्णय में दुविधा"],
    weaknessesEn: ["Escapism", "Over-sensitivity", "Poor boundaries", "Indecision"],
    careerHi:
      "मीन जातक कला, संगीत, फिल्म और साहित्य में अमर रचनाएं देते हैं। चिकित्सा, नर्सिंग, काउंसलिंग और हीलिंग इनके करुण स्वभाव से मेल खाते हैं। आध्यात्म, ज्योतिष और धार्मिक संस्थाओं में भी विशेष सफलता मिलती है। समुद्र, पानी और रसायन से जुड़े व्यवसाय भी अनुकूल हैं।",
    careerEn:
      "Meena natives create timeless work in art, music, film, and literature. Medicine, nursing, counselling, and healing match their compassionate nature. They also find special success in spirituality, astrology, and religious institutions. Businesses linked to the sea, water, and chemicals also favor them.",
    loveHi:
      "मीन का प्रेम इस लोक का नहीं लगता — ये साथी में परमात्मा देखते हैं और संपूर्ण समर्पण करते हैं। रोमांस में स्वप्निल, कोमल और त्यागी होते हैं। इतना देते हैं कि कई बार स्वयं को खो बैठते हैं — संतुलन ज़रूरी है। कर्क और वृश्चिक के साथ इनका मिलन आत्मिक होता है।",
    loveEn:
      "Meena's love seems not of this world — they see the divine in their partner and surrender completely. In romance they are dreamy, tender, and self-sacrificing. They give so much they sometimes lose themselves — balance is vital. Their union with Karka and Vrishchika is soul-deep.",
    healthHi:
      "पैर, तलवे और लसीका तंत्र मीन के संवेदनशील अंग हैं। नींद और दिनचर्या का ध्यान रखें; पलायन की प्रवृत्ति नशे की ओर न ले जाए। ध्यान और जल के समीप समय इनकी आत्मा को पोषण देता है।",
    healthEn:
      "Feet, soles, and the lymphatic system are sensitive areas. Guard sleep and routine; escapist tendencies must not drift toward addiction. Meditation and time near water nourish their soul.",
    compatible: [3, 7, 1, 9],
    incompatible: [2, 8, 6],
    mantraHi: "ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः",
    dates: "Feb 19 - Mar 20",
  },
];

export function getRashiById(id: number): RashiData {
  return RASHIS[((id % 12) + 12) % 12];
}
