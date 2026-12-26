export const site = {
  name: "Zafpan",
  legalName: "Zafpan, S.A.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://zafpan.com").replace(/\/$/, ""),
  phoneDisplay: "+507 6047 1107",
  phoneRaw: "50760471107",
  email: "robinson@zafpan.com",
  address: { street: "Big Creek, Isla Colón", postal: "01001", city: "Bocas del Toro", country: "Panama", countryCode: "PA" },
  kycUrl: "https://kyc.ynselegal.com",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Big+Creek+Isla+Colon+Bocas+del+Toro+Panama",
  updated: "2026-12-13",
};
export const wa = (text?: string) => `https://wa.me/${site.phoneRaw}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
