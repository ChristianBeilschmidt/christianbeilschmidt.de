export const languages = {
  de: "DE",
  en: "EN",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "de";

/** Path of the start page for each language. */
export const homePath: Record<Lang, string> = {
  de: "/",
  en: "/en/",
};

export const ui = {
  de: {
    "site.title": "Dr. Christian Beilschmidt",
    "hero.greeting": "Hallo, ich bin Christian Beilschmidt",
    "hero.subtitle": "Informatiker, Gründer & Speaker",
    "hero.intro":
      "Ich bin Informatiker aus Deutschland und interessiere mich für die Verarbeitung von Geodaten und den Entwurf von Systemen. Ich bin Mitgründer der Geo Engine GmbH und war zuvor wissenschaftlicher Mitarbeiter an der Philipps-Universität Marburg.",
    "hero.imageAlt": "Foto von Dr. Christian Beilschmidt",
    "geoEngine.text":
      "Geo Engine ist eine cloudbasierte Analyseplattform, die die Grenzen bestehender Lösungen am Markt überwindet. Sie verbindet Datenquellen so, dass Data Scientists sie interaktiv über Zeitintervalle verarbeiten und visuell analysieren können. Die Ergebnisse lassen sich über unsere Schnittstellen in Machine-Learning-Frameworks und Geschäftsprozesse integrieren oder Entscheidungsträgern als interaktive App präsentieren.",
    "github.text":
      "Viel von meinem Code findest du auf GitHub. Schau dir gern die Projekte an, an denen ich mitarbeite.",
    "publications.title": "Ausgewählte Publikationen",
    "social.title": "Social",
    "social.text": "Du erreichst mich gern über",
    "education.title": "Ausbildung",
    "footer.legal": "Impressum und Datenschutz",
    "nav.languageSwitch": "Sprache wählen",
  },
  en: {
    "site.title": "Dr. Christian Beilschmidt",
    "hero.greeting": "Hi, I'm Christian Beilschmidt",
    "hero.subtitle": "Computer Scientist, Entrepreneur & Speaker",
    "hero.intro":
      "I'm a Computer Scientist from Germany with an interest in geo data processing and systems design. I'm a co-founder of Geo Engine GmbH and was previously researcher at the University of Marburg.",
    "hero.imageAlt": "Picture of Dr. Christian Beilschmidt",
    "geoEngine.text":
      "Geo Engine is a cloud-based analysis platform that overcomes the limitations of existing solutions on the market. It connects data sources in such a way that data scientists can process them interactively over time intervals and analyze them visually. The results can be integrated into machine learning frameworks and business processes via our interfaces or presented to decision makers as an interactive app.",
    "github.text":
      "You can find lots of my code on GitHub. Feel free to check out the projects that I contribute to.",
    "publications.title": "Selected Publications",
    "social.title": "Social",
    "social.text": "Feel free to contact me via",
    "education.title": "Education",
    "footer.legal": "Legal Notice & Privacy",
    "nav.languageSwitch": "Choose language",
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)["de"];

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key];
}

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split("/");
  return first && first in languages ? (first as Lang) : defaultLang;
}
