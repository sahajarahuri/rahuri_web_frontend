/**
 * Site-wide settings defaults, shared by the settings API, the admin
 * Site Settings tab and the public site. Keep them in one place so the
 * three can never drift apart.
 */
export const SETTINGS_DEFAULTS = {
  selfRealisationVideoUrl: "https://www.youtube.com/watch?v=3395oxkxrxg",
  weeklyYoutubeUrl: "",
  socialYoutubeUrl: "",
  socialFacebookUrl: "https://www.facebook.com/share/1CW5dHLMyL/",
  socialInstagramUrl: "https://www.instagram.com/rahurisahajyoga?igsh=eHcwZWl0dXpwbjM5",

  /* "Upcoming programmes" section heading on the homepage */
  upcomingEyebrowEn: "At our centre",
  upcomingEyebrowMr: "आमच्या केंद्रात",
  upcomingTitleEn: "Upcoming programmes",
  upcomingTitleMr: "आगामी कार्यक्रम",
  upcomingLeadEn: "Pujas, meditations, gatherings — kept here for all seekers.",
  upcomingLeadMr: "पूजा, ध्यान, संमेलने — सर्व साधकांसाठी येथे ठेवलेले.",

  /* Centre contact persons, shown in the footer. Each: { name, nameMr, phone } */
  contacts: [],
};

/** Keys whose value is a plain string. */
export const STRING_SETTING_KEYS = Object.keys(SETTINGS_DEFAULTS).filter(
  (k) => typeof SETTINGS_DEFAULTS[k] === "string"
);

const MAX_CONTACTS = 20;

/**
 * Clean an untrusted list of contacts: keep only name / nameMr / phone
 * strings, trim them, and drop rows with neither a name nor a phone.
 */
export function sanitizeContacts(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter((c) => c && typeof c === "object")
    .map((c) => ({
      name: typeof c.name === "string" ? c.name.trim().slice(0, 120) : "",
      nameMr: typeof c.nameMr === "string" ? c.nameMr.trim().slice(0, 120) : "",
      phone: typeof c.phone === "string" ? c.phone.trim().slice(0, 40) : "",
    }))
    .filter((c) => c.name || c.nameMr || c.phone)
    .slice(0, MAX_CONTACTS);
}

/** A phone number as a tel: link (digits and a leading + only). */
export function telHref(phone) {
  return `tel:${String(phone || "").replace(/[^\d+]/g, "")}`;
}
