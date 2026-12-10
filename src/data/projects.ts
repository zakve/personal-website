import type { ImageMetadata } from "astro";

import businessCards from "@/assets/screenshots/business-cards.png";
import currencyConverter from "@/assets/screenshots/currency-converter.jpg";
import digitalProductPassport from "@/assets/screenshots/digital-product-passport.png";
import dior from "@/assets/screenshots/dior.jpg";
import domafin from "@/assets/screenshots/domafin.png";
import domafin2 from "@/assets/screenshots/domafin-2.png";
import eshop from "@/assets/screenshots/eshop.jpg";
import fcblev from "@/assets/screenshots/fcblev.png";
import fintokeiZone from "@/assets/screenshots/fintokei-zone.png";
import grafika from "@/assets/screenshots/grafika.png";
import hbkovo from "@/assets/screenshots/hbkovo.png";
import hypo from "@/assets/screenshots/hypo.png";
import idApp from "@/assets/screenshots/id-app.png";
import invoiceGenerator from "@/assets/screenshots/invoice-generator.png";
import magazine from "@/assets/screenshots/magazine.png";
import mustang from "@/assets/screenshots/mustang-rollup.png";
import norigin from "@/assets/screenshots/norigin.png";
import productProvenance from "@/assets/screenshots/product-provenance.png";
import productProvenance2 from "@/assets/screenshots/product-provenance-2.png";
import projectManagement from "@/assets/screenshots/project-management.png";
import purpleZone from "@/assets/screenshots/purple-zone.png";
import raweld from "@/assets/screenshots/raweld.jpg";
import sbdcil from "@/assets/screenshots/sbdcil.jpg";
import selitech from "@/assets/screenshots/selitech.jpg";
import selitechMix from "@/assets/screenshots/selitech-mix.jpg";
import tomtitapp from "@/assets/screenshots/tomtitapp.png";
import vutLetak from "@/assets/screenshots/vut-letak.png";

export type ProjectCategory = "app" | "ux" | "graphic";

export type Project = {
  title: string;
  type: string;
  category: ProjectCategory;
  // The first image is the cover. Add more to give the project a gallery.
  images: ImageMetadata[];
  // One short sentence saying what it is. Role and technologies have their own fields below.
  description?: string;
  // What you did on the project, for example "Frontend team lead".
  role?: string;
  // Optional short points that spell the role out. Shown as a list under the role in the project detail.
  highlights?: string[];
  // The company or client it was made for. Leave out for personal projects.
  madeFor?: string;
  // Technologies and tools, in the order you want them shown.
  stack?: string[];
  // A draft was written from the screenshot alone, so its texts only render in development.
  // Correct the description, role, madeFor and stack, then delete `draft: true` to publish them.
  draft?: boolean;
  href?: string;
  linkLabel?: string;
};

export const projectFilters: { value: ProjectCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "app", label: "Apps and web" },
  { value: "ux", label: "UX design" },
  { value: "graphic", label: "Graphic design" },
];

export const projects: Project[] = [
  {
    title: "Client Zone",
    type: "Web app",
    category: "app",
    images: [fintokeiZone],
    description:
      "Client zone for Fintokei traders, where they buy a challenge, follow their accounts and see their profit against the loss limits.",
    role: "Full-stack developer with the main responsibility for the client zone",
    highlights: [
      "Chose the technologies",
      "Built new features from start to finish and led whole projects",
      "Main contact for the marketing team and implemented Bloomreach",
      "Worked with operations and other teams",
    ],
    madeFor: "Fintokei (Purple Technology)",
    stack: ["Next.js", "React", "TypeScript", "AWS Lambda", "Step Functions", "Cognito", "GraphQL", "tRPC", "Bloomreach"],
  },
  {
    title: "Product Provenance",
    type: "Web and mobile app",
    category: "app",
    images: [productProvenance2, productProvenance, digitalProductPassport],
    description:
      "Apps that trace a product through its supply chain on a blockchain, from a consumer app to the Digital Product Passport.",
    role: "Frontend team lead",
    madeFor: "UNISOT",
    stack: ["React", "React Native"],
  },
  {
    title: "ID App",
    type: "Mobile app",
    category: "app",
    images: [idApp],
    description:
      "Digital identity app: people keep their ID in it, choose what they share with a company and sign documents.",
    role: "Frontend team lead",
    madeFor: "UNISOT",
    stack: ["React Native", "EBSI", "Blockchain"],
  },
  {
    title: "Raweld",
    type: "Website",
    category: "app",
    images: [raweld],
    description:
      "Website of a custom metalwork shop in South Moravia, with its services and a gallery of finished work.",
    role: "Built the website and set up the CMS",
    madeFor: "Raweld",
    stack: ["Astro", "Sanity CMS"],
    href: "https://raweld.cz/",
    linkLabel: "Visit the website",
  },
  {
    title: "SBD Cíl",
    type: "Website",
    category: "app",
    images: [sbdcil],
    description:
      "Website of a housing cooperative that looks after about 1,700 flats, with news, services and contacts for repairs.",
    role: "Built the website and set up the CMS",
    madeFor: "SBD Cíl",
    stack: ["Astro", "Sanity CMS"],
    href: "https://www.sbdcil.cz/",
    linkLabel: "Visit the website",
  },
  {
    title: "Domafin",
    type: "UX and UI design",
    category: "ux",
    images: [domafin2, domafin],
    description: "Web and mobile apps for managing home finances.",
    role: "UX/UI designer and frontend developer",
    madeFor: "Allrisk",
    stack: ["Vue.js"],
  },
  {
    title: "Purple Zone",
    type: "Web app",
    category: "app",
    images: [purpleZone],
    description:
      "Client portal of the broker Purple Trading: deposits, accounts, investment strategies and ETF portfolios.",
    role: "Full-stack developer",
    highlights: ["Built new features from start to finish and led whole projects"],
    madeFor: "Purple Trading (Purple Technology)",
    stack: ["Next.js", "React", "TypeScript", "AWS Lambda", "Step Functions", "Cognito", "GraphQL", "tRPC"],
  },
  {
    title: "Invoice generator",
    type: "Web app",
    category: "app",
    images: [invoiceGenerator],
    description: "Internal app for managing and generating invoices for clients.",
    role: "Designer and frontend developer",
    madeFor: "Allrisk",
    stack: ["Adobe XD", "Vue.js", "Vue Material"],
  },
  {
    title: "Project Management",
    type: "Web app",
    category: "app",
    images: [projectManagement],
    description:
      "Tool for managing projects and tasks: counts by status, a timeline and a searchable table with deadlines and owners.",
    role: "UX/UI designer",
    madeFor: "Allrisk",
    stack: ["Adobe XD", "Java", "Liferay", "PostgreSQL", "Freemarker", "Bootstrap"],
  },
  {
    title: "Tomtit.app",
    type: "Website",
    category: "app",
    images: [tomtitapp],
    description: "Landing page for Tomtit, a tool for building automated tests without code.",
    role: "Built the website in Wix",
    madeFor: "Tomtit",
    stack: ["Wix"],
  },
  {
    title: "Currency Converter",
    type: "Web app",
    category: "app",
    images: [currencyConverter],
    description: "Currency converter with rates from openexchangerates.org and statistics of past conversions.",
    role: "Personal project",
    stack: ["React", "TypeScript", "Node.js", "AWS DynamoDB"],
    href: "https://currency-converter-frontend.vercel.app",
    linkLabel: "Open the live app",
  },
  {
    title: "Norigin Media",
    type: "UX and UI design",
    category: "ux",
    images: [norigin],
    description: "Responsive email newsletter for a maker of TV apps.",
    role: "UX/UI designer",
    madeFor: "Norigin Media",
  },
  {
    title: "Eshop",
    type: "Mobile app",
    category: "app",
    images: [eshop],
    description: "Shop app with login, a cart and orders.",
    role: "Personal project",
    stack: ["React Native", "Firebase"],
    href: "https://github.com/zakve/react-native-eshop",
    linkLabel: "Source on GitHub",
  },
  {
    title: "Selitech",
    type: "Logo and identity",
    category: "graphic",
    images: [selitech, selitechMix],
    description: "Logo and business cards for an IT administration company.",
    role: "Graphic designer",
    madeFor: "Selitech",
  },
  {
    title: "Rollup",
    type: "Print design",
    category: "graphic",
    images: [mustang],
    description: "Roll-up banner for a competition for business owners.",
    role: "Graphic designer",
    madeFor: "Allrisk",
  },
  {
    title: "Magazine",
    type: "Print design",
    category: "graphic",
    images: [magazine],
    description: "Layout of a landscape brochure.",
    role: "Graphic designer",
    madeFor: "Allrisk",
  },
  {
    title: "Business cards",
    type: "Print design",
    category: "graphic",
    images: [businessCards],
    description: "Double-sided business cards with a QR code that saves the contact.",
    role: "Graphic designer",
    madeFor: "Allrisk",
  },
  {
    title: "Mortgage",
    type: "Print design",
    category: "graphic",
    images: [hypo],
    description: "Leaflet for a mortgage offer from 2017.",
    role: "Graphic designer",
    madeFor: "Allrisk",
  },
  {
    title: "HB Kovo",
    type: "Logo",
    category: "graphic",
    images: [hbkovo],
    description: "Logo in orange and white.",
    role: "Graphic designer",
    madeFor: "HB-Kovo",
  },
  {
    title: "Dior",
    type: "Graphic design",
    category: "graphic",
    images: [dior],
    description: "Concept for a perfume advertisement.",
    role: "Graphic designer",
  },
  {
    title: "VUT poster",
    type: "Poster",
    category: "graphic",
    images: [vutLetak],
    description: "Poster for Vuťákoviny 2015, a welcome event for first-year students.",
    role: "Graphic designer",
    madeFor: "Brno University of Technology",
  },
  {
    title: "Assorted designs",
    type: "Graphic design",
    category: "graphic",
    images: [grafika],
    description: "Web banners for Allrisk and two logo versions for Cyklisti.cz.",
    role: "Graphic designer",
  },
  {
    title: "FBC Lev",
    type: "Graphic design",
    category: "graphic",
    images: [fcblev],
    description: "Crest and polo shirt design for a floorball club.",
    role: "Graphic designer",
    madeFor: "FBC Lev",
  },
];
