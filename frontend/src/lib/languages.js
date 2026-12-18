// A tenant's primary language: the same list as backend/src/lib/languages.js
// (a backend test checks they match).
export const LANGUAGES = [
  ["ENGLISH", "English"],
  ["SPANISH", "Spanish"],
  ["CHINESE", "Chinese"],
  ["VIETNAMESE", "Vietnamese"],
  ["TAGALOG", "Tagalog"],
  ["KOREAN", "Korean"],
  ["ARABIC", "Arabic"],
  ["RUSSIAN", "Russian"],
  ["FRENCH", "French"],
  ["HAITIAN_CREOLE", "Haitian Creole"],
  ["PORTUGUESE", "Portuguese"],
  ["HINDI", "Hindi"],
  ["SOMALI", "Somali"],
  ["AMHARIC", "Amharic"],
  ["NEPALI", "Nepali"],
  ["BURMESE", "Burmese"],
  ["CHUUKESE", "Chuukese"],
  ["MARSHALLESE", "Marshallese"],
  ["SAMOAN", "Samoan"],
  ["CHAMORRO", "Chamorro"],
  ["JAPANESE", "Japanese"],
  ["GERMAN", "German"],
  ["POLISH", "Polish"],
  ["UKRAINIAN", "Ukrainian"],
  ["PERSIAN", "Persian (Farsi or Dari)"],
  ["PASHTO", "Pashto"],
  ["OTHER", "Another language"]
];

export const languageName = (t) => (t?.primaryLanguage === "OTHER" ? t.primaryLanguageOther || "Another language" : Object.fromEntries(LANGUAGES)[t?.primaryLanguage] || null);
