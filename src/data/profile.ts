import type { ImageMetadata } from "astro";
import type { Lang } from "../i18n/ui";
import linkedin from "../assets/img/linkedin.png";
import xing from "../assets/img/xing.png";
import twitter from "../assets/img/twitter.png";

export interface Publication {
  authors: string;
  title: string;
  venue: string;
}

export const publications: Publication[] = [
  {
    authors:
      "Christian Beilschmidt, Thomas Fober, Michael Mattig, Bernhard Seeger",
    title:
      "A Linear-Time Algorithm for the Aggregation and Visualization of Big Spatial Point Data.",
    venue: "SIGSPATIAL/GIS 2017: 73:1-73:4",
  },
  {
    authors:
      "Christian Beilschmidt, Johannes Drönner, Nikolaus Glombiewski, Christian Heigele, Jana Holznigenkemper, Anna Isenberg, Michael Körber, Michael Mattig, Andreas Morgen, Bernhard Seeger",
    title: "Pretty Fly for a VAT GUI: Visualizing Event Patterns for Flight Data.",
    venue: "DEBS 2019: 224-227",
  },
  {
    authors:
      "Christian Beilschmidt, Johannes Drönner, Michael Mattig, Bernhard Seeger",
    title: "VAT: A System for Data-Driven Biodiversity Research.",
    venue: "EDBT 2017: 546-549",
  },
];

export interface Social {
  name: string;
  url: string;
  icon: ImageMetadata;
}

export const socials: Social[] = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/christian-beilschmidt/",
    icon: linkedin,
  },
  {
    name: "XING",
    url: "https://www.xing.com/profile/Christian_Beilschmidt",
    icon: xing,
  },
  {
    name: "Twitter",
    url: "https://twitter.com/cbeilschmidt",
    icon: twitter,
  },
];

export interface Degree {
  degree: Record<Lang, string>;
  institution: Record<Lang, string>;
}

export const education: Degree[] = [
  {
    degree: {
      de: "Dr. rer. nat. Informatik, 2019",
      en: "Dr. rer. nat. Computer Science, 2019",
    },
    institution: {
      de: "Philipps-Universität Marburg",
      en: "Philipps University Marburg, Germany",
    },
  },
  {
    degree: {
      de: "M. Sc. Informatik, 2013",
      en: "M. Sc. Computer Science, 2013",
    },
    institution: {
      de: "Universität Bonn",
      en: "University of Bonn, Germany",
    },
  },
  {
    degree: {
      de: "B. Sc. Informatik, 2012",
      en: "B. Sc. Computer Science, 2012",
    },
    institution: {
      de: "Universität Bonn",
      en: "University of Bonn, Germany",
    },
  },
];
