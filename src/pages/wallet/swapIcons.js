// Bundled swap icons (the CSP blocks remote images). Only the coins and
// partners drawn in the design have a logo; everything else gets a letter
// avatar from avatarStyle().

const COIN_ICONS = {
  bdx: require("assets/swap/coins/bdx.svg"),
  eth: require("assets/swap/coins/eth.svg"),
  bnb: require("assets/swap/coins/bnb.svg"),
  sol: require("assets/swap/coins/sol.svg"),
  trx: require("assets/swap/coins/trx.svg"),
  pol: require("assets/swap/coins/pol.svg"),
  btc: require("assets/swap/coins/btc.svg"),
  xmr: require("assets/swap/coins/xmr.svg"),
  usdt: require("assets/swap/coins/usdt.svg")
};

const PARTNER_ICONS = {
  exolix: require("assets/swap/partners/exolix.png"),
  changenow: require("assets/swap/partners/changenow.png"),
  stealthex: require("assets/swap/partners/stealthex.png"),
  swapter: require("assets/swap/partners/swapter.png")
};

const KNOWN_COLORS = {
  ETH: "#8a92b2",
  BTC: "#f7931a",
  XMR: "#ff6600",
  SOL: "#9945ff",
  BNB: "#f0b90b",
  BDX: "#00ad7c",
  USDT: "#26a17b",
  USDC: "#2775ca"
};

function toIconModule(icon) {
  return icon && icon.default ? icon.default : icon || null;
}

export function getCoinIcon(ticker) {
  return toIconModule(COIN_ICONS[String(ticker || "").toLowerCase()]);
}

// Icon of a token without a bundled logo. Re-checks the host here as well:
// this is where the remote image is rendered (see img-src in electron-main.js).
export function getRemoteCoinIcon(iconUrl) {
  try {
    const parsedUrl = new URL(iconUrl);
    return parsedUrl.protocol === "https:" &&
      parsedUrl.hostname === "s2.coinmarketcap.com"
      ? parsedUrl.href
      : null;
  } catch (parseError) {
    return null;
  }
}

export function getPartnerIcon(partnerPath) {
  return toIconModule(PARTNER_ICONS[String(partnerPath || "").toLowerCase()]);
}

export function getAvatarLetter(name) {
  return String(name || "")
    .charAt(0)
    .toUpperCase();
}

// A letter on a per-name colour: known coins fixed, everything else a stable
// hue derived from the name.
export function getAvatarStyle(name) {
  const label = String(name || "").toUpperCase();
  let background = KNOWN_COLORS[label];
  if (!background) {
    let hash = 0;
    for (let i = 0; i < label.length; i++) {
      hash = (hash * 31 + label.charCodeAt(i)) % 360;
    }
    background = `hsl(${hash}, 55%, 45%)`;
  }
  return { backgroundColor: background };
}
