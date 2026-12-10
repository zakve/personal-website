export type Talk = {
  // Shown as written, for example "Nov 2026". Leave out if unknown.
  date?: string;
  title: string;
  kind: "University course" | "University lecture" | "Conference talk" | "Meetup talk" | "Workshop" | "Course";
  where: string;
  href?: string;
  linkLabel?: string;
  sample?: boolean;
};

export const talks: Talk[] = [
  {
    date: "2025",
    title: "Introduction to testing",
    kind: "Course",
    where: "Lecturer of the Czechitas course Úvod do testování",
    href: "https://www.czechitas.cz/kurzy/uvod-do-testovani",
    linkLabel: "Course page (in Czech)",
  },
  {
    date: "2025",
    title: "Connecting AI and blockchain: a case study of a digital certificates platform",
    kind: "Conference talk",
    where: "PEFnet 2025, Mendel University in Brno",
    href: "https://doi.org/10.11118/978-80-7701-062-7",
    linkLabel: "Book of abstracts",
  },
  {
    date: "2025",
    title: "Issuing micro-credentials with Bloxberg blockchain",
    kind: "Conference talk",
    where: "ECOS 2025, Mendel University in Brno",
    href: "https://doi.org/10.11118/978-80-7701-047-4-0172",
    linkLabel: "Paper",
  },
  {
    date: "2024",
    title: "Blockchain and Cryptocurrencies",
    kind: "University course",
    where: "Taught at the Faculty of Business and Economics, Mendel University in Brno",
    href: "https://is.mendelu.cz/katalog/syllabus.pl?predmet=143702",
    linkLabel: "Syllabus",
  },
  {
    date: "2024",
    title: "Enhancing micro-credentials with blockchain",
    kind: "Conference talk",
    where: "ECOS 2024, Mendel University in Brno",
    href: "https://doi.org/10.11118/978-80-7509-990-7-0201",
    linkLabel: "Paper",
  },
  {
    date: "2023",
    title: "Concept of P2P energy trading mobile application",
    kind: "Conference talk",
    where: "PEFnet 2023, Mendel University in Brno",
    href: "https://pefnet.mendelu.cz/wcd/w-rek-pefnet/sborni_pefnet23_final.pdf",
    linkLabel: "Book of abstracts (PDF)",
  },
  {
    date: "2023",
    title: "Digitization of university diplomas in the European Union",
    kind: "Conference talk",
    where: "CSOC 2023, held online",
    href: "https://doi.org/10.1007/978-3-031-35311-6_39",
    linkLabel: "Paper",
  },
  {
    date: "2023",
    title: "An overview of blockchain platforms considering options for peer-to-peer energy trading implementation",
    kind: "Conference talk",
    where: "ECOS 2023, Mendel University in Brno",
    href: "https://doi.org/10.11118/978-80-7509-913-6",
    linkLabel: "Book of abstracts",
  },
];
