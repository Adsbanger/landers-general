const DEFAULT_USD_PRIZE = "$374,000";

const prizeByCountry = {
  TH: "60,000 ฿",
  BD: "1,000,000 Tk",
  NG: "₦ 750,000",
  PH: "₱50,000",
  AZ: "10,000 ₼",
  DEFAULT: DEFAULT_USD_PRIZE,
};

const countryToLanguage = {
  TH: "th",
  BD: "bn",
  NG: "en",
  PH: "tl",
  AZ: "az",
};

// Only locales that exist
const availableLocales = ["en", "tl", "th", "bn", "az"];

const DEFAULT_LANGUAGE = "en";
const DEFAULT_COUNTRY = null; // force USD default if unknown

/* =========================
   PRIZE IMAGE (COUNTRY-BASED)
   ========================= */

const prizeImageByCountry = {
  NG: "img/prizes/cash/cash-ng.webp",
  PH: "img/prizes/cash/cash-ph.webp",
  TH: "img/prizes/cash/cash-th.webp",
  AZ: "img/prizes/cash/cash-az.webp",
  BD: "img/prizes/cash/cash-bd.webp",
};

const DEFAULT_PRIZE_IMAGE = "img/prizes/cash/cash-usd.webp";

const locales = {
  en: {
    header: {
      h1: "Congratulations!",
      h2a: "You have a chance to win",
      prizeLine: "{{prize}}",
    },
    message: {
      p1: "You've been selected for a chance to win {{prize}}. Register before the timer ends.",
      p2: "The faster you register, the higher your chance to win!",
    },
    hurry: "Hurry up before it ends!",
    cta: "Continue",
  },

  tl: {
    header: {
      h1: "Binabati ka namin!",
      h2a: "May pagkakataon kang manalo ng",
      prizeLine: "{{prize}}",
    },
    message: {
      p1: "Napili ka para magkaroon ng pagkakataong manalo ng {{prize}}. Mag-rehistro bago matapos ang oras.",
      p2: "Mas mabilis kang mag-rehistro, mas mataas ang tsansang manalo!",
    },
    hurry: "Magmadali bago matapos!",
    cta: "Magpatuloy",
  },

  th: {
    header: {
      h1: "ขอแสดงความยินดี!",
      h2a: "คุณมีโอกาสลุ้นรับ",
      prizeLine: "{{prize}}",
    },
    message: {
      p1: "คุณได้รับเลือกให้มีโอกาสลุ้นรับ {{prize}} กรุณาลงทะเบียนก่อนเวลาจะหมด",
      p2: "ยิ่งคุณลงทะเบียนเร็ว โอกาสชนะก็ยิ่งสูงขึ้น!",
    },
    hurry: "รีบหน่อย ก่อนหมดเวลา!",
    cta: "ดำเนินการต่อ",
  },

  bn: {
    header: {
      h1: "অভিনন্দন!",
      h2a: "আপনার জেতার সুযোগ রয়েছে",
      prizeLine: "{{prize}}",
    },
    message: {
      p1: "আপনাকে {{prize}} জেতার সুযোগের জন্য নির্বাচিত করা হয়েছে। সময় শেষ হওয়ার আগে নিবন্ধন করুন।",
      p2: "আপনি যত দ্রুত নিবন্ধন করবেন, জেতার সম্ভাবনা তত বেশি হবে!",
    },
    hurry: "দ্রুত করুন, সময় শেষ হচ্ছে!",
    cta: "চালিয়ে যান",
  },

  az: {
    header: {
      h1: "Təbrik edirik!",
      h2a: "Qazanmaq şansınız var",
      prizeLine: "{{prize}}",
    },
    message: {
      p1: "{{prize}} qazanmaq şansı üçün seçilmisiniz. Vaxt bitməmiş qeydiyyatdan keçin.",
      p2: "Nə qədər tez qeydiyyatdan keçsəniz, qazanma şansınız bir o qədər yüksək olar!",
    },
    hurry: "Tələsin, vaxt bitir!",
    cta: "Davam et",
  },
};

/* =========================
   COUNTRY DETECTION
   ========================= */

function getCountryCode() {
  const p = new URLSearchParams(window.location.search);
  const fromUrl = (p.get("lang") || p.get("country") || "").toUpperCase();
  if (fromUrl) return fromUrl;

  const fromGlobal = (window.COUNTRY_CODE || window.countryCode || "").toUpperCase();
  if (fromGlobal) return fromGlobal;

  return null;
}

/* =========================
   LANGUAGE RESOLUTION
   ========================= */

function getLanguageFromBrowser() {
  const lang = (navigator.language || DEFAULT_LANGUAGE).slice(0, 2).toLowerCase();
  return availableLocales.includes(lang) ? lang : DEFAULT_LANGUAGE;
}

const countryCode = getCountryCode();

// Prize resolution (USD default if unknown)
const prize =
  (countryCode && prizeByCountry[countryCode]) ||
  prizeByCountry.DEFAULT;

// Language resolution
let pageLanguage =
  (countryCode && countryToLanguage[countryCode]) ||
  getLanguageFromBrowser() ||
  DEFAULT_LANGUAGE;

if (!availableLocales.includes(pageLanguage)) {
  pageLanguage = DEFAULT_LANGUAGE;
}

/* =========================
   I18N ENGINE
   ========================= */

function getByPath(obj, path) {
  return path.split(".").reduce((acc, key) => (acc && acc[key] != null ? acc[key] : null), obj);
}

function interpolate(template, vars) {
  return String(template).replace(/\{\{\s*([\w.-]+)\s*\}\}/g, (_, k) =>
    vars[k] != null ? String(vars[k]) : ""
  );
}

function translatePage() {
  const dict = locales[pageLanguage] || locales[DEFAULT_LANGUAGE];
  const elements = document.querySelectorAll("[data-i18n]");

  elements.forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const text = getByPath(dict, key);
    if (text == null) return;

    el.textContent = interpolate(text, { prize });
  });
}

function applyPrizeImage(countryCode) {
  const img = document.querySelector("img.prize-image");
  if (!img) return;

  const src =
    (countryCode && prizeImageByCountry[countryCode]) ||
    DEFAULT_PRIZE_IMAGE;

  img.src = src;

  console.log(img);

  img.onerror = function () {
    img.src = DEFAULT_PRIZE_IMAGE;
  };
}


applyPrizeImage(countryCode);
translatePage();
