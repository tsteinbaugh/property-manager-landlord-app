// A tenant's primary language (Legal Tracker, Taylor, 2026-12-17): asked on the
// tenant's page and in the portal, used where the law wants a notice in the
// tenant's primary language. A general list, not one place's: each place's
// forms say which of these they come in (legalNotices.js FORM_LANGUAGES).
const LANGUAGES = [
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
  ["OTHER", "Another language"],
];
const NAMES = Object.fromEntries(LANGUAGES);
const isLanguage = (v) => Boolean(NAMES[v]);
// A person's language in words: the list's name, or what they typed for Other.
const languageName = (t) => (t?.primaryLanguage === "OTHER" ? t.primaryLanguageOther || "another language" : NAMES[t?.primaryLanguage] || null);

module.exports = { LANGUAGES, isLanguage, languageName };
