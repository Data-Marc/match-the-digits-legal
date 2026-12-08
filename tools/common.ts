// Coordonnées publiques et références partagées par toutes les langues.
import { readFileSync } from "node:fs";
export interface LegalSection {
  id: string;
  title: string;
  content?: string;
  subsections?: { subtitle: string; content: string }[];
}
export interface LegalDoc {
  updated?: string; // date propre au document lorsqu'elle diffère de la date commune
  sections: LegalSection[];
}
export interface Locale {
  code: string; // attribut lang + hreflang
  dir: string; // "" pour la racine (anglais), sinon "fr/", "de/"...
  name: string; // nom de la langue dans sa propre langue
  updated: string; // date de mise à jour, formatée dans la langue
  ui: {
    legalDocuments: string;
    privacyPolicy: string;
    termsOfUse: string;
    support: string;
    privacySub: string;
    termsSub: string;
    supportSub: string;
    lastUpdated: string;
    footer: string; // après « Match the Digits · »
    indexDesc: string;
    privacyDesc: string;
    termsDesc: string;
    supportDesc: string;
    supportIntro: string;
    emailSupport: string;
    faqTitle: string;
    language: string;
    translationNote: string; // "" pour le français (version de référence)
  };
  faq: [string, string][];
  privacy: LegalDoc;
  terms: LegalDoc;
}

export const BASE = "https://data-marc.github.io/match-the-digits-legal";
export const EMAIL = "hello@primisia.com";
// Médiateur communiqué et confirmé par l'éditeur le 3 décembre 2026.
export const CM2C = {
  name: "CM2C",
  address: "49 rue de Ponthieu\n75008 PARIS",
  phone: "01 89 47 00 14",
  website: "https://www.cm2c.net/declarer-un-litige.php",
  email: "litiges@cm2c.net",
} as const;
export const ADDRESS = "17 rue Raspail, 92300 Levallois-Perret, France";
export const PHONE = "+33 7 69 18 24 97";
export const IDS = "SIREN 106684699, SIRET 10668469900015";
export const VAT = "FR87106684699";
export const REG = "RCS Nanterre 106 684 699";
export const HOST = "GitHub, Inc. (GitHub Pages), 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA";
// Official support portal; do not invent a telephone number or an unverified email.
export const HOST_SUPPORT = "https://support.github.com";
export const CNIL = "CNIL (Commission nationale de l'informatique et des libertés), Service des plaintes, 3 place de Fontenoy, 75007 Paris, France";
export const CNIL_URL = "https://www.cnil.fr/fr/adresser-une-plainte";
export const GOOGLE_PRIVACY = "https://policies.google.com/privacy";
export const GOOGLE_PARTNERS = "https://policies.google.com/technologies/partner-sites";
export const APPLE_EULA = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";
export const APPLE_REFUND = "https://reportaproblem.apple.com";
export const GOOGLE_REFUND = "https://support.google.com/googleplay/answer/15574897";
export const privacyUrl = (dir: string) => `${BASE}/${dir}privacy-policy.html`;

/** Licences tierces : noms propres, identiques dans toutes les langues. */
export const LICENSES = [
  "decode-uri-component (Sam Verschueren): MIT License",
  "Poppins (The Poppins Project Authors): SIL Open Font License 1.1",
  "Noto Sans / Thai (The Noto Project Authors), Noto Sans JP / KR / SC (Adobe): SIL Open Font License 1.1",
  "@expo/vector-icons: MIT License",
  "Font Awesome 6 Free (Fonticons, Inc.): font files — SIL Open Font License 1.1; related code — MIT License. https://fontawesome.com/license/free",
  "Ionicons (Ionic): MIT License. https://github.com/ionic-team/ionicons/blob/main/LICENSE",
  "Plus Jakarta Sans (The Plus Jakarta Sans Project Authors): SIL Open Font License 1.1; source of the outlined Hint/Add numerals. https://github.com/tokotype/PlusJakartaSans/blob/master/OFL.txt",
  "Material Icons (Google): Apache License 2.0",
  "Material Design Icons (Pictogrammers): Pictogrammers Free License (Apache License 2.0)",
  "\"Game experience level increased\" (Mixkit): Mixkit Sound Effects Free License",
  "\"Upbeat corporate music - Palm Trees in Stereo\" (Cinematic-Soul, Pixabay): Pixabay Content License",
]
  .map((l) => `• ${l}`)
  .join("\n");

// Original notices are included in the generated HTML and app JSON, not only in source comments.
export const THIRD_PARTY_NOTICES = [
  ["decode-uri-component", "decode-uri-component-MIT.txt"],
  ["Noto Sans JP / KR / SC", "Noto-CJK-OFL.txt"],
  ["Noto Sans", "Noto-Sans-OFL.txt"],
  ["Noto Sans Thai", "Noto-Thai-OFL.txt"],
  ["Font Awesome 6 Free", "FontAwesome6-Free-LICENSE.txt"],
  ["Ionicons", "Ionicons-LICENSE.txt"],
  ["Plus Jakarta Sans", "PlusJakartaSans-OFL.txt"],
].map(([name, file]) => `${name}\n\n${readFileSync(new URL(`./licenses/${file}`, import.meta.url), "utf8").trim()}`).join("\n\n");

export const TRANSFER_DOCUMENTS = [
  "Contabo : https://docs.contabo.com/docs/dpa/dpa/",
  "Cloudflare : https://www.cloudflare.com/cloudflare-customer-dpa/",
  "RevenueCat : https://www.revenuecat.com/dpa",
  "Google/Firebase : https://firebase.google.com/terms/data-processing-terms",
  "Google : https://policies.google.com/privacy/frameworks",
  "Backblaze : https://help.backblaze.com/hc/en-us/articles/360004146953-Data-Processing-Addendum",
  "Apple : https://www.apple.com/legal/privacy/en-ww/",
  "GitHub : https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
].join("\n");
