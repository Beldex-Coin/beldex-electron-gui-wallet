// Real country flag SVGs (flag-icons 4x3, https://github.com/lipis/flag-icons)
// stored in src/assets/flags and keyed by locale code.
const FLAGS = {
  "en-us": require("assets/flags/us.svg"),
  ru: require("assets/flags/ru.svg"),
  de: require("assets/flags/de.svg"),
  fr: require("assets/flags/fr.svg"),
  es: require("assets/flags/es.svg"),
  "pt-br": require("assets/flags/br.svg")
};

export function flagUrl(code) {
  return FLAGS[code] || "";
}

// en-us -> EN_US, ru -> RU_RU
export function localeCode(code) {
  const [language, region = language] = code.toUpperCase().split("-");
  return `${language}_${region}`;
}
