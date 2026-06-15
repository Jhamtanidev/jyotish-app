export interface NakshatraData {
  id: number;
  nameHi: string;
  nameEn: string;
  symbol: string;
  lordHi: string;
  lordEn: string;
  deity: string;
  ganaHi: string;
  natureHi: string;
  natureEn: string;
  luckyLetterHi: string;
  rashiSpan: string;
}

export const NAKSHATRAS: NakshatraData[] = [
  {
    id: 0,
    nameHi: "अश्विनी",
    nameEn: "Ashwini",
    symbol: "घोड़े का सिर",
    lordHi: "केतु",
    lordEn: "Ketu",
    deity: "अश्विनी कुमार",
    ganaHi: "देव",
    natureHi:
      "अश्विनी जातक तेज़, फुर्तीले और उपचार-शक्ति से युक्त होते हैं। देव-वैद्य अश्विनी कुमारों का आशीर्वाद इन्हें चिकित्सा और सेवा की ओर खींचता है। हर काम में पहल और गति इनकी पहचान है।",
    natureEn:
      "Ashwini natives are swift, energetic, and gifted with healing power. Blessed by the divine physicians, they are drawn to medicine and service. Initiative and speed mark everything they do.",
    luckyLetterHi: "चू चे चो ला",
    rashiSpan: "मेष",
  },
  {
    id: 1,
    nameHi: "भरणी",
    nameEn: "Bharani",
    symbol: "योनि",
    lordHi: "शुक्र",
    lordEn: "Shukra",
    deity: "यम",
    ganaHi: "मनुष्य",
    natureHi:
      "भरणी जातक तीव्र इच्छाशक्ति और गहरे संकल्प के स्वामी होते हैं। यमराज के अधिपत्य से ये जीवन-मृत्यु के गूढ़ रहस्यों को समझते हैं। कठोर परिश्रम और सहनशीलता से बड़े बोझ उठा लेते हैं।",
    natureEn:
      "Bharani natives possess fierce willpower and deep resolve. Ruled by Yama, they grasp the mysteries of life and death. Through hard work and endurance they carry the heaviest burdens.",
    luckyLetterHi: "ली लू ले लो",
    rashiSpan: "मेष",
  },
  {
    id: 2,
    nameHi: "कृत्तिका",
    nameEn: "Krittika",
    symbol: "अग्नि की लौ / छुरा",
    lordHi: "सूर्य",
    lordEn: "Surya",
    deity: "अग्नि",
    ganaHi: "राक्षस",
    natureHi:
      "कृत्तिका जातक अग्नि के समान तेजस्वी और शुद्ध करने वाले होते हैं। अन्याय के विरुद्ध इनकी जिह्वा तलवार बन जाती है। आलोचक स्वभाव के पीछे एक रक्षक और पोषक हृदय छिपा है।",
    natureEn:
      "Krittika natives are radiant and purifying like fire itself. Against injustice their tongue becomes a sword. Behind the critical exterior hides a protective, nurturing heart.",
    luckyLetterHi: "अ ई उ ए",
    rashiSpan: "मेष–वृषभ",
  },
  {
    id: 3,
    nameHi: "रोहिणी",
    nameEn: "Rohini",
    symbol: "बैलगाड़ी / रथ",
    lordHi: "चंद्र",
    lordEn: "Chandra",
    deity: "ब्रह्मा (प्रजापति)",
    ganaHi: "मनुष्य",
    natureHi:
      "रोहिणी चंद्रमा की सबसे प्रिय पत्नी है — इसके जातक आकर्षण, सौंदर्य और सृजन-शक्ति से भरपूर होते हैं। कला और भौतिक समृद्धि इनकी ओर स्वयं खिंची आती है। स्थिरता और भोग-विलास दोनों का संगम इनमें दिखता है।",
    natureEn:
      "Rohini is the Moon's most beloved — its natives overflow with charm, beauty, and creative power. Art and material abundance are naturally drawn to them. They blend stability with a taste for life's pleasures.",
    luckyLetterHi: "ओ वा वी वू",
    rashiSpan: "वृषभ",
  },
  {
    id: 4,
    nameHi: "मृगशिरा",
    nameEn: "Mrigashira",
    symbol: "हिरण का सिर",
    lordHi: "मंगल",
    lordEn: "Mangal",
    deity: "सोम (चंद्र)",
    ganaHi: "देव",
    natureHi:
      "मृगशिरा जातक हिरण की तरह कोमल, जिज्ञासु और सदा खोज में रहने वाले होते हैं। ज्ञान की प्यास इन्हें नई राहों पर ले जाती है। मधुर वाणी और संवेदनशील मन इनके आभूषण हैं।",
    natureEn:
      "Mrigashira natives are gentle, curious, and forever seeking, like the deer. Thirst for knowledge leads them down new paths. Sweet speech and a sensitive mind are their ornaments.",
    luckyLetterHi: "वे वो का की",
    rashiSpan: "वृषभ–मिथुन",
  },
  {
    id: 5,
    nameHi: "आर्द्रा",
    nameEn: "Ardra",
    symbol: "अश्रु की बूंद / मणि",
    lordHi: "राहु",
    lordEn: "Rahu",
    deity: "रुद्र",
    ganaHi: "मनुष्य",
    natureHi:
      "आर्द्रा जातक तूफ़ान के बाद की वर्षा हैं — विध्वंस से नवसृजन निकालते हैं। रुद्र की ऊर्जा इन्हें तीक्ष्ण बुद्धि और गहन भावनाएं देती है। जीवन में बड़े परिवर्तन झेलकर ये और निखरते हैं।",
    natureEn:
      "Ardra natives are the rain after the storm — they draw renewal out of destruction. Rudra's energy grants them piercing intellect and intense emotion. Great upheavals only polish them brighter.",
    luckyLetterHi: "कू घ ङ छ",
    rashiSpan: "मिथुन",
  },
  {
    id: 6,
    nameHi: "पुनर्वसु",
    nameEn: "Punarvasu",
    symbol: "धनुष और तरकश",
    lordHi: "गुरु",
    lordEn: "Guru",
    deity: "अदिति",
    ganaHi: "देव",
    natureHi:
      "पुनर्वसु का अर्थ है 'पुनः प्रकाश' — इसके जातक हर पतन के बाद लौट आते हैं। माता अदिति की कृपा से इनमें असीम उदारता और क्षमाशीलता होती है। सादगी और सच्चाई इनके जीवन के स्तंभ हैं।",
    natureEn:
      "Punarvasu means 'light returning' — its natives always come back after every fall. Mother Aditi's grace fills them with boundless generosity and forgiveness. Simplicity and truth are the pillars of their life.",
    luckyLetterHi: "के को हा ही",
    rashiSpan: "मिथुन–कर्क",
  },
  {
    id: 7,
    nameHi: "पुष्य",
    nameEn: "Pushya",
    symbol: "गाय का थन / फूल",
    lordHi: "शनि",
    lordEn: "Shani",
    deity: "बृहस्पति",
    ganaHi: "देव",
    natureHi:
      "पुष्य सबसे शुभ नक्षत्र माना जाता है — इसके जातक पोषण और कल्याण के स्रोत होते हैं। धर्मपरायणता और सेवा-भाव इनके स्वभाव में रचा-बसा है। जहां ये रहते हैं, वहां समृद्धि फलती-फूलती है।",
    natureEn:
      "Pushya is considered the most auspicious nakshatra — its natives are wellsprings of nourishment and welfare. Piety and service are woven into their nature. Wherever they dwell, prosperity blossoms.",
    luckyLetterHi: "हू हे हो डा",
    rashiSpan: "कर्क",
  },
  {
    id: 8,
    nameHi: "आश्लेषा",
    nameEn: "Ashlesha",
    symbol: "कुंडली मारा सर्प",
    lordHi: "बुध",
    lordEn: "Budh",
    deity: "नाग (सर्प देव)",
    ganaHi: "राक्षस",
    natureHi:
      "आश्लेषा जातक सर्प के समान गूढ़, सम्मोहक और कुशाग्र होते हैं। दूसरों के मन की परतें खोलने में ये सिद्धहस्त हैं। इनकी कुंडलिनी ऊर्जा इन्हें रहस्य-विद्या और मनोविज्ञान की ओर खींचती है।",
    natureEn:
      "Ashlesha natives are enigmatic, hypnotic, and razor-sharp like the serpent. They are masters at unpeeling the layers of others' minds. Their kundalini energy pulls them toward mysticism and psychology.",
    luckyLetterHi: "डी डू डे डो",
    rashiSpan: "कर्क",
  },
  {
    id: 9,
    nameHi: "मघा",
    nameEn: "Magha",
    symbol: "राजसिंहासन",
    lordHi: "केतु",
    lordEn: "Ketu",
    deity: "पितृगण",
    ganaHi: "राक्षस",
    natureHi:
      "मघा जातक राजसी गरिमा और पूर्वजों के आशीर्वाद के साथ जन्म लेते हैं। परंपरा, वंश और सम्मान इनके लिए सर्वोपरि हैं। नेतृत्व और उदारता का अद्भुत मेल इनमें दिखता है।",
    natureEn:
      "Magha natives are born with royal dignity and ancestral blessings. Tradition, lineage, and honor stand above all for them. They display a rare blend of leadership and generosity.",
    luckyLetterHi: "मा मी मू मे",
    rashiSpan: "सिंह",
  },
  {
    id: 10,
    nameHi: "पूर्वा फाल्गुनी",
    nameEn: "Purva Phalguni",
    symbol: "झूला / पलंग के अगले पाए",
    lordHi: "शुक्र",
    lordEn: "Shukra",
    deity: "भग",
    ganaHi: "मनुष्य",
    natureHi:
      "पूर्वा फाल्गुनी जातक जीवन के उत्सव हैं — प्रेम, कला और आनंद इनके संगी हैं। भग देवता इन्हें सौभाग्य और भोग प्रदान करते हैं। विश्राम और सृजन के बीच संतुलन इनकी कला है।",
    natureEn:
      "Purva Phalguni natives are life's celebration — love, art, and joy walk beside them. The deity Bhaga grants them fortune and pleasure. Balancing rest and creation is their art.",
    luckyLetterHi: "मो टा टी टू",
    rashiSpan: "सिंह",
  },
  {
    id: 11,
    nameHi: "उत्तरा फाल्गुनी",
    nameEn: "Uttara Phalguni",
    symbol: "पलंग के पिछले पाए",
    lordHi: "सूर्य",
    lordEn: "Surya",
    deity: "अर्यमा",
    ganaHi: "मनुष्य",
    natureHi:
      "उत्तरा फाल्गुनी जातक मित्रता और वचन के पक्के होते हैं। अर्यमा देव इन्हें संधि, विवाह और साझेदारी में सफलता देते हैं। उदारता के साथ कर्तव्यनिष्ठा इनका स्वभाव है।",
    natureEn:
      "Uttara Phalguni natives are steadfast in friendship and word. The deity Aryaman blesses them in alliances, marriage, and partnership. Generosity joined with duty defines their nature.",
    luckyLetterHi: "टे टो पा पी",
    rashiSpan: "सिंह–कन्या",
  },
  {
    id: 12,
    nameHi: "हस्त",
    nameEn: "Hasta",
    symbol: "हथेली / हाथ",
    lordHi: "चंद्र",
    lordEn: "Chandra",
    deity: "सविता (सूर्य)",
    ganaHi: "देव",
    natureHi:
      "हस्त जातकों के हाथों में हुनर बसता है — शिल्प, चिकित्सा या लेखन, हर कार्य में दक्षता दिखाते हैं। बुद्धि चतुर और हास्य-विनोद से भरी होती है। परिश्रम से अपना भाग्य स्वयं गढ़ते हैं।",
    natureEn:
      "Skill lives in the hands of Hasta natives — craft, healing, or writing, they excel at all. Their mind is clever and full of humor. Through effort they carve their own destiny.",
    luckyLetterHi: "पू ष ण ठ",
    rashiSpan: "कन्या",
  },
  {
    id: 13,
    nameHi: "चित्रा",
    nameEn: "Chitra",
    symbol: "चमकता रत्न / मोती",
    lordHi: "मंगल",
    lordEn: "Mangal",
    deity: "त्वष्टा (विश्वकर्मा)",
    ganaHi: "राक्षस",
    natureHi:
      "चित्रा जातक देव-शिल्पी विश्वकर्मा की संतान हैं — सौंदर्य और निर्माण इनकी साधना है। चमकदार व्यक्तित्व और कलात्मक दृष्टि इन्हें भीड़ से अलग करती है। ये साधारण को असाधारण बना देते हैं।",
    natureEn:
      "Chitra natives are children of Vishwakarma, the divine architect — beauty and creation are their devotion. A dazzling personality and artistic eye set them apart. They turn the ordinary into the extraordinary.",
    luckyLetterHi: "पे पो रा री",
    rashiSpan: "कन्या–तुला",
  },
  {
    id: 14,
    nameHi: "स्वाति",
    nameEn: "Swati",
    symbol: "हवा में लहराता पौधा",
    lordHi: "राहु",
    lordEn: "Rahu",
    deity: "वायु",
    ganaHi: "देव",
    natureHi:
      "स्वाति जातक वायु के समान स्वतंत्र और लचीले होते हैं। ये झुकते हैं पर टूटते नहीं — हर परिस्थिति में संतुलन बना लेते हैं। व्यापार और कूटनीति में इनकी प्रतिभा खिलती है।",
    natureEn:
      "Swati natives are free and flexible like the wind. They bend but never break — finding balance in every situation. Their talent blossoms in trade and diplomacy.",
    luckyLetterHi: "रू रे रो ता",
    rashiSpan: "तुला",
  },
  {
    id: 15,
    nameHi: "विशाखा",
    nameEn: "Vishakha",
    symbol: "तोरण द्वार",
    lordHi: "गुरु",
    lordEn: "Guru",
    deity: "इन्द्राग्नि",
    ganaHi: "राक्षस",
    natureHi:
      "विशाखा जातक लक्ष्य के प्रति एकाग्र और विजय के लिए जन्मे होते हैं। इंद्र और अग्नि की संयुक्त शक्ति इन्हें अद्भुत महत्वाकांक्षा देती है। जो ठान लें, उसे पाकर ही रुकते हैं।",
    natureEn:
      "Vishakha natives are laser-focused and born for victory. The combined power of Indra and Agni grants them tremendous ambition. Once they set a goal, they stop only upon reaching it.",
    luckyLetterHi: "ती तू ते तो",
    rashiSpan: "तुला–वृश्चिक",
  },
  {
    id: 16,
    nameHi: "अनुराधा",
    nameEn: "Anuradha",
    symbol: "कमल",
    lordHi: "शनि",
    lordEn: "Shani",
    deity: "मित्र",
    ganaHi: "देव",
    natureHi:
      "अनुराधा जातक मित्रता और भक्ति के प्रतीक हैं — कीचड़ में भी कमल की तरह खिलते हैं। मित्र देवता इन्हें संबंध जोड़ने की दिव्य कला देते हैं। दूर देश में सफलता इनके भाग्य में लिखी होती है।",
    natureEn:
      "Anuradha natives symbolize friendship and devotion — blooming like the lotus even in mud. The deity Mitra grants them the divine art of building bonds. Success in distant lands is written in their destiny.",
    luckyLetterHi: "ना नी नू ने",
    rashiSpan: "वृश्चिक",
  },
  {
    id: 17,
    nameHi: "ज्येष्ठा",
    nameEn: "Jyeshtha",
    symbol: "कान की बाली / छत्र",
    lordHi: "बुध",
    lordEn: "Budh",
    deity: "इन्द्र",
    ganaHi: "राक्षस",
    natureHi:
      "ज्येष्ठा का अर्थ है 'सबसे बड़ा' — इसके जातक रक्षक और ज़िम्मेदारी उठाने वाले होते हैं। इंद्र की शक्ति इन्हें संकट में नेतृत्व की क्षमता देती है। बाहरी कठोरता के नीचे गहरा अपनापन छिपा रहता है।",
    natureEn:
      "Jyeshtha means 'the eldest' — its natives are protectors and burden-bearers. Indra's power gives them command in crisis. Beneath the stern exterior lies deep tenderness.",
    luckyLetterHi: "नो या यी यू",
    rashiSpan: "वृश्चिक",
  },
  {
    id: 18,
    nameHi: "मूल",
    nameEn: "Mula",
    symbol: "जड़ों का गुच्छा",
    lordHi: "केतु",
    lordEn: "Ketu",
    deity: "निर्ऋति",
    ganaHi: "राक्षस",
    natureHi:
      "मूल जातक हर बात की जड़ तक जाते हैं — सतही उत्तर इन्हें संतुष्ट नहीं करते। केतु की ऊर्जा इन्हें अध्यात्म और गहन शोध की ओर ले जाती है। पुराने को उखाड़कर नया रचने का साहस इनमें जन्मजात है।",
    natureEn:
      "Mula natives dig to the root of everything — surface answers never satisfy them. Ketu's energy draws them to spirituality and deep research. The courage to uproot the old and create anew is innate.",
    luckyLetterHi: "ये यो भा भी",
    rashiSpan: "धनु",
  },
  {
    id: 19,
    nameHi: "पूर्वाषाढ़ा",
    nameEn: "Purva Ashadha",
    symbol: "हाथी का दांत / पंखा",
    lordHi: "शुक्र",
    lordEn: "Shukra",
    deity: "आपः (जल देवता)",
    ganaHi: "मनुष्य",
    natureHi:
      "पूर्वाषाढ़ा का अर्थ है 'अजेय' — इसके जातक जल की तरह हर बाधा का रास्ता निकाल लेते हैं। आत्मविश्वास और ओज इनकी वाणी में झलकता है। ये दूसरों को प्रेरित और शुद्ध करने की शक्ति रखते हैं।",
    natureEn:
      "Purva Ashadha means 'the invincible' — like water, its natives find a way past every obstacle. Confidence and vigor shine in their speech. They hold the power to inspire and purify others.",
    luckyLetterHi: "भू धा फा ढा",
    rashiSpan: "धनु",
  },
  {
    id: 20,
    nameHi: "उत्तराषाढ़ा",
    nameEn: "Uttara Ashadha",
    symbol: "मचान / हाथी का दांत",
    lordHi: "सूर्य",
    lordEn: "Surya",
    deity: "विश्वेदेव",
    ganaHi: "मनुष्य",
    natureHi:
      "उत्तराषाढ़ा जातक 'अंतिम विजय' के स्वामी होते हैं — इनकी जीत स्थायी होती है। धर्म के मार्ग पर अडिग रहकर ये सर्वमान्य नेता बनते हैं। धैर्य और सत्यनिष्ठा इनके अस्त्र हैं।",
    natureEn:
      "Uttara Ashadha natives own the 'final victory' — their triumphs endure. Unwavering on the path of dharma, they become universally accepted leaders. Patience and integrity are their weapons.",
    luckyLetterHi: "भे भो जा जी",
    rashiSpan: "धनु–मकर",
  },
  {
    id: 21,
    nameHi: "श्रवण",
    nameEn: "Shravana",
    symbol: "कान / तीन पदचिह्न",
    lordHi: "चंद्र",
    lordEn: "Chandra",
    deity: "विष्णु",
    ganaHi: "देव",
    natureHi:
      "श्रवण जातक सुनने और सीखने की दिव्य कला के धनी होते हैं — ज्ञान इन तक स्वयं चलकर आता है। भगवान विष्णु की कृपा से ये उत्कृष्ट शिक्षक और मार्गदर्शक बनते हैं। वाणी और श्रवण दोनों इनके माध्यम हैं।",
    natureEn:
      "Shravana natives hold the divine art of listening and learning — knowledge walks to them on its own. By Vishnu's grace they become exceptional teachers and guides. Both speech and hearing are their instruments.",
    luckyLetterHi: "खी खू खे खो",
    rashiSpan: "मकर",
  },
  {
    id: 22,
    nameHi: "धनिष्ठा",
    nameEn: "Dhanishta",
    symbol: "ढोल / मृदंग",
    lordHi: "मंगल",
    lordEn: "Mangal",
    deity: "अष्ट वसु",
    ganaHi: "राक्षस",
    natureHi:
      "धनिष्ठा जातक संगीत, लय और समृद्धि के वरदान के साथ जन्मते हैं। आठ वसुओं का आशीर्वाद इन्हें धन और यश दोनों देता है। ये खाली ढोल नहीं — भीतर से भी उतने ही समृद्ध होते हैं।",
    natureEn:
      "Dhanishta natives are born with the gifts of music, rhythm, and abundance. The blessing of the eight Vasus brings them both wealth and fame. They are no hollow drum — equally rich within.",
    luckyLetterHi: "गा गी गू गे",
    rashiSpan: "मकर–कुंभ",
  },
  {
    id: 23,
    nameHi: "शतभिषा",
    nameEn: "Shatabhisha",
    symbol: "सौ तारों का घेरा",
    lordHi: "राहु",
    lordEn: "Rahu",
    deity: "वरुण",
    ganaHi: "राक्षस",
    natureHi:
      "शतभिषा का अर्थ है 'सौ वैद्य' — इसके जातक जन्मजात उपचारक और रहस्यवादी होते हैं। वरुण देव इन्हें गूढ़ विद्याओं और औषधि का ज्ञान देते हैं। एकांतप्रिय स्वभाव के भीतर ब्रह्मांड जितनी गहराई होती है।",
    natureEn:
      "Shatabhisha means 'a hundred healers' — its natives are born healers and mystics. Varuna grants them knowledge of the occult and of medicine. Within their solitary nature lies the depth of the cosmos.",
    luckyLetterHi: "गो सा सी सू",
    rashiSpan: "कुंभ",
  },
  {
    id: 24,
    nameHi: "पूर्वाभाद्रपद",
    nameEn: "Purva Bhadrapada",
    symbol: "तलवार / दो मुख वाला पुरुष",
    lordHi: "गुरु",
    lordEn: "Guru",
    deity: "अज एकपाद",
    ganaHi: "मनुष्य",
    natureHi:
      "पूर्वाभाद्रपद जातक तप और तीव्रता के प्रतीक हैं — साधारण जीवन इन्हें रास नहीं आता। ये आदर्शों के लिए सर्वस्व झोंकने वाले होते हैं। भीतर की अग्नि इन्हें परिवर्तनकारी बनाती है।",
    natureEn:
      "Purva Bhadrapada natives embody austerity and intensity — an ordinary life never suits them. They give their all for their ideals. The fire within makes them agents of transformation.",
    luckyLetterHi: "से सो दा दी",
    rashiSpan: "कुंभ–मीन",
  },
  {
    id: 25,
    nameHi: "उत्तराभाद्रपद",
    nameEn: "Uttara Bhadrapada",
    symbol: "जल में शयन करता सर्प",
    lordHi: "शनि",
    lordEn: "Shani",
    deity: "अहिर्बुध्न्य",
    ganaHi: "मनुष्य",
    natureHi:
      "उत्तराभाद्रपद जातक गहरे सागर की तरह शांत और बुद्धिमान होते हैं। क्रोध को नियंत्रित करने की अद्भुत क्षमता इन्हें महान बनाती है। त्याग और परोपकार इनके जीवन का धर्म है।",
    natureEn:
      "Uttara Bhadrapada natives are calm and wise like the deep ocean. Their remarkable mastery over anger makes them great. Sacrifice and benevolence are the dharma of their life.",
    luckyLetterHi: "दू थ झ ञ",
    rashiSpan: "मीन",
  },
  {
    id: 26,
    nameHi: "रेवती",
    nameEn: "Revati",
    symbol: "मछली / मृदंग",
    lordHi: "बुध",
    lordEn: "Budh",
    deity: "पूषा",
    ganaHi: "देव",
    natureHi:
      "रेवती अंतिम नक्षत्र है — इसके जातक करुणा और पालन-पोषण के सागर होते हैं। पूषा देव इन्हें यात्राओं में रक्षा और मार्ग में सफलता देते हैं। हर जीव के प्रति इनकी ममता इन्हें सबका प्रिय बनाती है।",
    natureEn:
      "Revati is the final nakshatra — its natives are oceans of compassion and nurturing. The deity Pushan protects their journeys and crowns their paths with success. Their tenderness toward every being makes them beloved by all.",
    luckyLetterHi: "दे दो चा ची",
    rashiSpan: "मीन",
  },
];

export function getNakshatraById(id: number): NakshatraData {
  return NAKSHATRAS[((id % 27) + 27) % 27];
}
