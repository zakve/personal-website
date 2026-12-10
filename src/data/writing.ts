export type Writing = {
  year: number;
  title: string;
  kind: "Journal article" | "Conference paper" | "Conference abstract" | "Software" | "Article";
  authors?: string;
  venue: string;
  summary?: string;
  href: string;
  linkLabel: string;
  sample?: boolean;
};

export const writing: Writing[] = [
  {
    year: 2026,
    title: "Trusted micro-credentials: issuance and verification with blockchain technology",
    kind: "Journal article",
    authors: "M. Zaklasnik, A. Gono, R. Farana, O. Faldik, O. Trenz",
    venue: "International Journal of Information and Learning Technology, 43(5), 515–530",
    summary:
      "A way to issue academic micro-credentials that stay verifiable even after the issuing institution is gone. Only a hash and the issuer's identifier go on the Bloxberg blockchain.",
    href: "https://doi.org/10.1108/IJILT-12-2025-0411",
    linkLabel: "doi.org/10.1108/IJILT-12-2025-0411",
  },
  {
    year: 2025,
    title: "Issuing micro-credentials with Bloxberg blockchain",
    kind: "Conference paper",
    authors: "M. Záklasník, V. Konečná, O. Faldík, O. Trenz, A. Gono",
    venue: "ECOS 2025, Mendel University in Brno, 172–181",
    summary:
      "A proof of concept with a REST API and a React frontend for registering issuers and for issuing, verifying and revoking certificates, with personal data kept off-chain.",
    href: "https://doi.org/10.11118/978-80-7701-047-4-0172",
    linkLabel: "doi.org/10.11118/978-80-7701-047-4-0172",
  },
  {
    year: 2025,
    // The registered title is Czech: "Aplikace pro správu mikrocertifikátů v blockchainovém prostředí Bloxberg".
    title: "Application for managing micro-credentials on the Bloxberg blockchain",
    kind: "Software",
    authors: "A. Gono, O. Faldík, T. Buchníčková, E. Praunsperger, R. Trtil, A. Veverka, M. Záklasník, O. Trenz",
    venue: "Mendel University in Brno",
    href: "https://smart.mendelu.cz/mikrocertifikaty/en",
    linkLabel: "smart.mendelu.cz/mikrocertifikaty",
  },
  {
    year: 2025,
    title: "Connecting AI and blockchain: a case study of a digital certificates platform",
    kind: "Conference abstract",
    authors: "M. Záklasník, A. Gono, O. Faldík, R. Farana, O. Trenz",
    venue: "PEFnet 2025: Extended abstracts, Mendel University in Brno, 57–58",
    href: "https://doi.org/10.11118/978-80-7701-062-7",
    linkLabel: "doi.org/10.11118/978-80-7701-062-7",
  },
  {
    year: 2024,
    title: "Enhancing micro-credentials with blockchain",
    kind: "Conference paper",
    authors: "M. Záklasník, V. Konečná, O. Faldík, O. Trenz, A. Gono",
    venue: "ECOS 2024, Mendel University in Brno, 201–210",
    summary:
      "Why certificates stored in one central place are fragile, and how a blockchain can make digital certificates in education harder to forge and easier to check.",
    href: "https://doi.org/10.11118/978-80-7509-990-7-0201",
    linkLabel: "doi.org/10.11118/978-80-7509-990-7-0201",
  },
  {
    year: 2023,
    title: "Digitization of university diplomas in the European Union",
    kind: "Conference paper",
    authors: "M. Záklasník, R. Farana, S. Surma",
    venue: "Software Engineering Research in System Science, CSOC 2023, Springer, 382–390",
    href: "https://doi.org/10.1007/978-3-031-35311-6_39",
    linkLabel: "doi.org/10.1007/978-3-031-35311-6_39",
  },
  {
    year: 2023,
    title: "An overview of blockchain platforms considering options for peer-to-peer energy trading implementation",
    kind: "Conference abstract",
    authors: "M. Záklasník, V. Konečná, O. Faldík, O. Trenz",
    venue: "ECOS 2023: Abstracts, Mendel University in Brno, 60",
    href: "https://doi.org/10.11118/978-80-7509-913-6",
    linkLabel: "doi.org/10.11118/978-80-7509-913-6",
  },
  {
    year: 2023,
    title: "Concept of P2P energy trading mobile application",
    kind: "Conference abstract",
    authors: "M. Záklasník, O. Faldík, O. Trenz, V. Konečná",
    venue: "PEFnet 2023: Extended abstracts, Mendel University in Brno, 117–118",
    href: "https://pefnet.mendelu.cz/wcd/w-rek-pefnet/sborni_pefnet23_final.pdf",
    linkLabel: "Book of abstracts (PDF)",
  },
];
