const fs = require("fs");
const path = require("path");
const { LANGUAGES, isLanguage, languageName } = require("./languages");

// The tenant's primary language (2026-12-17): the screens' copy of the list
// must match this one.
describe("languages", () => {
  it("matches the frontend's list", () => {
    const src = fs.readFileSync(path.join(__dirname, "../../../frontend/src/lib/languages.js"), "utf8");
    const list = JSON.parse(src.slice(src.indexOf("["), src.indexOf("];") + 1));
    expect(list).toEqual(LANGUAGES);
  });
  it("names a language, or what was typed for Other", () => {
    expect(isLanguage("SPANISH")).toBe(true);
    expect(isLanguage("KLINGON")).toBe(false);
    expect(languageName({ primaryLanguage: "OTHER", primaryLanguageOther: "Tigrinya" })).toBe("Tigrinya");
    expect(languageName({ primaryLanguage: null })).toBeNull();
  });
});
