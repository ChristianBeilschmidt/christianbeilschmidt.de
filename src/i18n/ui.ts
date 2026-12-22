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
    "site.description":
      "Dr. Christian Beilschmidt, Informatiker und Mitgründer der Geo Engine GmbH: Geodaten, Datenbanksysteme und Softwarearchitektur.",
    "nav.main": "Hauptnavigation",
    "nav.work": "Arbeit",
    "nav.publications": "Publikationen",
    "nav.education": "Ausbildung",
    "nav.contact": "Kontakt",
    "nav.languageSwitch": "Sprache wählen",
    "hero.tagline": "Informatiker · Gründer · Speaker",
    "hero.intro":
      "Ich verbinde Geodaten, Datenbanksysteme und Softwarearchitektur. Als Mitgründer der Geo Engine GmbH baue ich eine Plattform für die Analyse raumzeitlicher Daten; zuvor habe ich an der Philipps-Universität Marburg geforscht.",
    "hero.cta": "Kontakt aufnehmen",
    "hero.imageAlt": "Foto von Dr. Christian Beilschmidt",
    "work.title": "Arbeit",
    "geoEngine.role": "Mitgründer",
    "geoEngine.text":
      "Eine cloudfähige Analyseplattform, die Datenquellen so verbindet, dass Data Scientists sie interaktiv über Zeitintervalle verarbeiten und visuell analysieren können. Ergebnisse fließen über Schnittstellen in Machine-Learning-Frameworks und Geschäftsprozesse oder als interaktive App zu Entscheidungsträgern.",
    "openSource.title": "Open Source",
    "openSource.text":
      "Viel von meinem Code ist öffentlich auf GitHub. Schau dir gern die Projekte an, an denen ich mitarbeite.",
    "publications.title": "Ausgewählte Publikationen",
    "education.title": "Ausbildung",
    "contact.title": "Kontakt",
    "contact.text": "Du erreichst mich gern über",
    "footer.legal": "Impressum und Datenschutz",
  },
  en: {
    "site.title": "Dr. Christian Beilschmidt",
    "site.description":
      "Dr. Christian Beilschmidt, computer scientist and co-founder of Geo Engine GmbH: geodata, database systems and software architecture.",
    "nav.main": "Main navigation",
    "nav.work": "Work",
    "nav.publications": "Publications",
    "nav.education": "Education",
    "nav.contact": "Contact",
    "nav.languageSwitch": "Choose language",
    "hero.tagline": "Computer Scientist · Founder · Speaker",
    "hero.intro":
      "I bring together geodata, database systems and software architecture. As a co-founder of Geo Engine GmbH, I build a platform for analysing spatio-temporal data; before that, I did research at the University of Marburg.",
    "hero.cta": "Get in touch",
    "hero.imageAlt": "Picture of Dr. Christian Beilschmidt",
    "work.title": "Work",
    "geoEngine.role": "Co-founder",
    "geoEngine.text":
      "A cloud-ready analysis platform that connects data sources so that data scientists can process them interactively over time intervals and analyse them visually. Results flow through interfaces into machine learning frameworks and business processes, or reach decision makers as an interactive app.",
    "openSource.title": "Open Source",
    "openSource.text":
      "Much of my code is public on GitHub. Feel free to check out the projects I contribute to.",
    "publications.title": "Selected Publications",
    "education.title": "Education",
    "contact.title": "Contact",
    "contact.text": "Feel free to reach out via",
    "footer.legal": "Legal Notice & Privacy",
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
