const PRIZE = "₦ 750,000";
const PRIZE_IMAGE = "img/prizes/cash/cash-nigerian.webp";

const content = {
  header: {
    h1: "Congratulations!",
    h2a: "You have a chance to win",
    prizeLine: PRIZE,
  },
  message: {
    p1: `You've been selected to win ${PRIZE}.`,
    p2: " Confirm your mobile number to receive your prize.",
  },
  hurry: "Limited Availability",
  cta: "Continue",
};

function getByPath(obj, path) {
  return path.split(".").reduce((acc, key) => {
    return acc && acc[key] != null ? acc[key] : null;
  }, obj);
}

function translatePage() {
  const elements = document.querySelectorAll("[data-i18n]");

  elements.forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const text = getByPath(content, key);
    if (text == null) return;
    el.textContent = text;
  });
}

function applyPrizeImage() {
  const img = document.querySelector("img.prize-image");
  if (!img) return;

  img.src = PRIZE_IMAGE;
  img.onerror = function () {
    img.src = PRIZE_IMAGE;
  };
}

applyPrizeImage();
translatePage();