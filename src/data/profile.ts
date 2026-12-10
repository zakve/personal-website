export const profile = {
  name: "Martin Zaklasnik",
  role: "Full-stack developer and designer",
  location: "Brno, Czech Republic",
  countryCode: "CZ",
  // Shown in the hero and reused in profile.md, llms.txt and resume.json.
  summary:
    "I'm a full-stack developer and designer in Brno. I build web and mobile apps at Purple Technology and, as a PhD student at Mendel University, research blockchain-backed micro-credentials.",
  links: [
    { label: "GitHub", href: "https://github.com/zakve" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/zaklasnikm/" },
    { label: "ORCID", href: "https://orcid.org/0000-0003-0279-8995" },
  ],
  skills: [
    { group: "Frontend", tools: ["TypeScript", "React", "React Native", "Next.js", "Vue.js", "Flutter", "Tailwind CSS"] },
    {
      group: "Backend",
      tools: ["Node.js", "AWS serverless (Lambda, Step Functions, S3, Cognito)", "SST", "GraphQL", "tRPC", "REST"],
    },
    { group: "Data and tests", tools: ["PostgreSQL", "DynamoDB", "Jest", "Cypress"] },
    { group: "Design", tools: ["Figma", "Adobe XD", "Adobe CC", "UX and UI design", "wireframes", "logos and print"] },
    { group: "Research", tools: ["Blockchain", "micro-credentials"] },
  ],
  languages: [
    { language: "Czech", fluency: "native" },
    { language: "English", fluency: "professional" },
  ],
  // Shown as a link under the reading list.
  goodreadsUrl: "https://www.goodreads.com/zakve",
};
