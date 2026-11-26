// Translations for text the main process shows itself: native dialogs, the
// app menu and OS notifications. It uses the same locale files as the
// renderer (src/i18n), so there is one source of truth per language.
//
// The renderer owns the language choice (saved in its localStorage). It
// tells the backend on "core/init" and on every "core/set_language", which
// calls setLocale() here. The last choice is also saved to a small file, so
// text shown before the renderer connects (e.g. the startup error dialog)
// uses it too.
import * as fs from "fs";
import * as path from "path";
import { app } from "electron";
import enUS from "../../src/i18n/en-us";
import ru from "../../src/i18n/ru";
import de from "../../src/i18n/de";
import fr from "../../src/i18n/fr";
import es from "../../src/i18n/es";
import ptBR from "../../src/i18n/pt-br";

const FALLBACK_LOCALE = "en-us";
const MESSAGES = {
  "en-us": enUS,
  ru,
  de,
  fr,
  es,
  "pt-br": ptBR
};
const LOCALE_FILE = "ui-locale.json";

// Own keys only: a plain `MESSAGES[lang]` check would also accept names
// inherited from Object.prototype, such as "constructor".
const isKnownLocale = lang =>
  typeof lang === "string" &&
  Object.prototype.hasOwnProperty.call(MESSAGES, lang);

let locale = null;
const listeners = [];

function localeFilePath() {
  return path.join(app.getPath("userData"), LOCALE_FILE);
}

function loadSavedLocale() {
  try {
    const saved = JSON.parse(fs.readFileSync(localeFilePath(), "utf8"));
    if (saved && isKnownLocale(saved.locale)) {
      return saved.locale;
    }
  } catch (e) {
    // No saved choice yet (first launch) or an unreadable file.
  }
  return FALLBACK_LOCALE;
}

export function getLocale() {
  if (locale === null) {
    locale = loadSavedLocale();
  }
  return locale;
}

// Ignores anything that isn't one of the bundled locale codes: the value
// arrives over the renderer WebSocket.
export function setLocale(lang) {
  if (!isKnownLocale(lang) || lang === getLocale()) {
    return;
  }
  locale = lang;
  try {
    fs.writeFileSync(localeFilePath(), JSON.stringify({ locale: lang }));
  } catch (e) {
    console.warn("Could not save UI locale", e.message);
  }
  listeners.forEach(listener => listener(lang));
}

export function onLocaleChange(listener) {
  listeners.push(listener);
}

function lookup(messages, key) {
  const value = key
    .split(".")
    .reduce((node, part) => (node ? node[part] : undefined), messages);
  return typeof value === "string" ? value : undefined;
}

// t("dialog.startupError.message", { port }) - the same key and {param}
// syntax the renderer's vue-i18n uses. Falls back to English, then to the
// key itself, so a missing translation never shows up as blank text.
export function t(key, params = {}) {
  const template =
    lookup(MESSAGES[getLocale()], key) ||
    lookup(MESSAGES[FALLBACK_LOCALE], key) ||
    key;
  return template.replace(/\{(\w+)\}/g, (match, name) =>
    Object.prototype.hasOwnProperty.call(params, name)
      ? String(params[name])
      : match
  );
}
