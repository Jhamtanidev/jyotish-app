export interface City {
  name: string;
  nameHi: string;
  lat: number;
  lon: number;
  tz: number;
}

export const CITIES: City[] = [
  { name: "Delhi", nameHi: "दिल्ली", lat: 28.6139, lon: 77.209, tz: 5.5 },
  { name: "Mumbai", nameHi: "मुंबई", lat: 19.076, lon: 72.8777, tz: 5.5 },
  { name: "Kolkata", nameHi: "कोलकाता", lat: 22.5726, lon: 88.3639, tz: 5.5 },
  { name: "Chennai", nameHi: "चेन्नई", lat: 13.0827, lon: 80.2707, tz: 5.5 },
  { name: "Bengaluru", nameHi: "बेंगलुरु", lat: 12.9716, lon: 77.5946, tz: 5.5 },
  { name: "Hyderabad", nameHi: "हैदराबाद", lat: 17.385, lon: 78.4867, tz: 5.5 },
  { name: "Ahmedabad", nameHi: "अहमदाबाद", lat: 23.0225, lon: 72.5714, tz: 5.5 },
  { name: "Pune", nameHi: "पुणे", lat: 18.5204, lon: 73.8567, tz: 5.5 },
  { name: "Surat", nameHi: "सूरत", lat: 21.1702, lon: 72.8311, tz: 5.5 },
  { name: "Jaipur", nameHi: "जयपुर", lat: 26.9124, lon: 75.7873, tz: 5.5 },
  { name: "Lucknow", nameHi: "लखनऊ", lat: 26.8467, lon: 80.9462, tz: 5.5 },
  { name: "Kanpur", nameHi: "कानपुर", lat: 26.4499, lon: 80.3319, tz: 5.5 },
  { name: "Nagpur", nameHi: "नागपुर", lat: 21.1458, lon: 79.0882, tz: 5.5 },
  { name: "Indore", nameHi: "इंदौर", lat: 22.7196, lon: 75.8577, tz: 5.5 },
  { name: "Bhopal", nameHi: "भोपाल", lat: 23.2599, lon: 77.4126, tz: 5.5 },
  { name: "Patna", nameHi: "पटना", lat: 25.5941, lon: 85.1376, tz: 5.5 },
  { name: "Vadodara", nameHi: "वडोदरा", lat: 22.3072, lon: 73.1812, tz: 5.5 },
  { name: "Ludhiana", nameHi: "लुधियाना", lat: 30.901, lon: 75.8573, tz: 5.5 },
  { name: "Agra", nameHi: "आगरा", lat: 27.1767, lon: 78.0081, tz: 5.5 },
  { name: "Nashik", nameHi: "नासिक", lat: 19.9975, lon: 73.7898, tz: 5.5 },
  { name: "Varanasi", nameHi: "वाराणसी", lat: 25.3176, lon: 82.9739, tz: 5.5 },
  { name: "Meerut", nameHi: "मेरठ", lat: 28.9845, lon: 77.7064, tz: 5.5 },
  { name: "Rajkot", nameHi: "राजकोट", lat: 22.3039, lon: 70.8022, tz: 5.5 },
  { name: "Amritsar", nameHi: "अमृतसर", lat: 31.634, lon: 74.8723, tz: 5.5 },
  { name: "Allahabad", nameHi: "प्रयागराज", lat: 25.4358, lon: 81.8463, tz: 5.5 },
  { name: "Ranchi", nameHi: "रांची", lat: 23.3441, lon: 85.3096, tz: 5.5 },
  { name: "Coimbatore", nameHi: "कोयंबटूर", lat: 11.0168, lon: 76.9558, tz: 5.5 },
  { name: "Jodhpur", nameHi: "जोधपुर", lat: 26.2389, lon: 73.0243, tz: 5.5 },
  { name: "Madurai", nameHi: "मदुरै", lat: 9.9252, lon: 78.1198, tz: 5.5 },
  { name: "Gwalior", nameHi: "ग्वालियर", lat: 26.2183, lon: 78.1828, tz: 5.5 },
  { name: "Vijayawada", nameHi: "विजयवाड़ा", lat: 16.5062, lon: 80.648, tz: 5.5 },
  { name: "Mysuru", nameHi: "मैसूर", lat: 12.2958, lon: 76.6394, tz: 5.5 },
  { name: "Thiruvananthapuram", nameHi: "तिरुवनंतपुरम", lat: 8.5241, lon: 76.9366, tz: 5.5 },
  { name: "Kochi", nameHi: "कोच्चि", lat: 9.9312, lon: 76.2673, tz: 5.5 },
  { name: "Guwahati", nameHi: "गुवाहाटी", lat: 26.1445, lon: 91.7362, tz: 5.5 },
  { name: "Chandigarh", nameHi: "चंडीगढ़", lat: 30.7333, lon: 76.7794, tz: 5.5 },
  { name: "Dehradun", nameHi: "देहरादून", lat: 30.3165, lon: 78.0322, tz: 5.5 },
  { name: "Haridwar", nameHi: "हरिद्वार", lat: 29.9457, lon: 78.1642, tz: 5.5 },
  { name: "Rishikesh", nameHi: "ऋषिकेश", lat: 30.0869, lon: 78.2676, tz: 5.5 },
  { name: "Shimla", nameHi: "शिमला", lat: 31.1048, lon: 77.1734, tz: 5.5 },
  { name: "Srinagar", nameHi: "श्रीनगर", lat: 34.0837, lon: 74.7973, tz: 5.5 },
  { name: "Jammu", nameHi: "जम्मू", lat: 32.7266, lon: 74.857, tz: 5.5 },
  { name: "Mathura", nameHi: "मथुरा", lat: 27.4924, lon: 77.6737, tz: 5.5 },
  { name: "Vrindavan", nameHi: "वृंदावन", lat: 27.5806, lon: 77.7006, tz: 5.5 },
  { name: "Ayodhya", nameHi: "अयोध्या", lat: 26.7922, lon: 82.1998, tz: 5.5 },
  { name: "Ujjain", nameHi: "उज्जैन", lat: 23.1765, lon: 75.7885, tz: 5.5 },
  { name: "Tirupati", nameHi: "तिरुपति", lat: 13.6288, lon: 79.4192, tz: 5.5 },
  { name: "Puri", nameHi: "पुरी", lat: 19.8135, lon: 85.8312, tz: 5.5 },
  { name: "Dwarka", nameHi: "द्वारका", lat: 22.2394, lon: 68.9678, tz: 5.5 },
  { name: "Kedarnath", nameHi: "केदारनाथ", lat: 30.7346, lon: 79.067, tz: 5.5 },
  { name: "Badrinath", nameHi: "बद्रीनाथ", lat: 30.7433, lon: 79.4938, tz: 5.5 },
];

export const DEFAULT_CITY: City = CITIES[0];

export function findCity(query: string): City | null {
  if (!query) return null;
  const q = query.trim().toLowerCase();
  if (!q) return null;
  return (
    CITIES.find(
      (c) =>
        c.name.toLowerCase() === q ||
        c.nameHi === query.trim() ||
        c.name.toLowerCase().startsWith(q) ||
        c.nameHi.startsWith(query.trim())
    ) ?? null
  );
}

export function searchCities(query: string, limit = 8): City[] {
  if (!query) return CITIES.slice(0, limit);
  const q = query.trim().toLowerCase();
  if (!q) return CITIES.slice(0, limit);
  return CITIES.filter(
    (c) => c.name.toLowerCase().includes(q) || c.nameHi.includes(query.trim())
  ).slice(0, limit);
}
