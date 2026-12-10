// Builds the machine-readable versions of the profile (profile.md, llms.txt, resume.json and JSON-LD)
// from the same data files as the page. Sample entries and draft descriptions are never included.
import { degrees, jobs } from "@/data/career";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { talks } from "@/data/teaching";
import { writing } from "@/data/writing";

const publicProjects = projects.filter((project) => project.description && !project.draft);
const publicWriting = writing.filter((item) => !item.sample);
const publicTalks = talks.filter((talk) => !talk.sample);

const languages = profile.languages.map(({ language, fluency }) => `${language} (${fluency})`).join(", ");

// "Purple Technology, Brno" -> ["Purple Technology", "Brno"]; "PhD, Informatics" -> ["PhD", "Informatics"].
const splitFirst = (text: string): [string, string | undefined] => {
  const [head, ...rest] = text.split(", ");
  return [head, rest.length > 0 ? rest.join(", ") : undefined];
};

export function profileMarkdown(site: URL): string {
  const lines = [
    `# ${profile.name}`,
    "",
    `> ${profile.summary}`,
    "",
    `- Role: ${profile.role}`,
    `- Location: ${profile.location}`,
    `- Website: ${site.href}`,
    ...profile.links.map((link) => `- ${link.label}: ${link.href}`),
    "",
    "## Skills",
    "",
    ...profile.skills.map(({ group, tools }) => `- ${group}: ${tools.join(", ")}`),
    `- Languages: ${languages}`,
    "",
    "## Experience",
    "",
    ...jobs.flatMap((job) => [`### ${job.role}, ${job.company} (${job.period})`, "", ...(job.summary ? [job.summary, ""] : [])]),
    "## Education",
    "",
    ...degrees.map((item) => `- ${item.degree}, ${item.school} (${item.period})`),
    "",
    "## Projects",
    "",
    ...publicProjects.flatMap((project) => [
      `### ${project.title} (${project.type})`,
      "",
      project.description ?? "",
      "",
      ...(project.role ? [`- Role: ${project.role}`] : []),
      ...(project.highlights ?? []).map((point) => `  - ${point}`),
      ...(project.madeFor ? [`- Made for: ${project.madeFor}`] : []),
      ...(project.stack ? [`- Technologies: ${project.stack.join(", ")}`] : []),
      ...(project.href ? [`- Link: ${project.href}`] : []),
      "",
    ]),
    "## Publications",
    "",
    ...publicWriting.map(
      (item) => `- ${item.authors ? `${item.authors}. ` : ""}${item.title} (${item.kind}, ${item.year}). ${item.venue}. ${item.href}`,
    ),
    "",
    "## Teaching and talks",
    "",
    ...publicTalks.map(
      (talk) =>
        `- ${talk.title} (${[talk.kind, talk.date].filter(Boolean).join(", ")}). ${talk.where}.${talk.href ? ` ${talk.href}` : ""}`,
    ),
    "",
  ];
  return lines.join("\n");
}

export function llmsTxt(site: URL): string {
  return [
    `# ${profile.name}`,
    "",
    `> ${profile.summary}`,
    "",
    "This is a personal site. The files below hold its content in formats that are easier to read than the page.",
    "",
    "## Profile",
    "",
    `- [Profile in Markdown](${new URL("profile.md", site).href}): experience, education, skills, projects, publications and talks`,
    `- [Résumé as JSON](${new URL("resume.json", site).href}): the same data in the JSON Resume format`,
    "",
    "## Links",
    "",
    ...profile.links.map((link) => `- [${link.label}](${link.href})`),
    "",
  ].join("\n");
}

export function resumeJson(site: URL) {
  return {
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: profile.name,
      label: profile.role,
      url: site.href,
      summary: profile.summary,
      location: { city: splitFirst(profile.location)[0], countryCode: profile.countryCode },
      profiles: profile.links.map((link) => ({ network: link.label, url: link.href })),
    },
    work: jobs.map((job) => {
      const [name, location] = splitFirst(job.company);
      return { name, location, position: job.role, startDate: job.start, endDate: job.end, summary: job.summary };
    }),
    education: degrees.map((item) => {
      const [studyType, area] = splitFirst(item.degree);
      return { institution: item.school, studyType, area, startDate: item.start, endDate: item.end };
    }),
    skills: profile.skills.map(({ group, tools }) => ({ name: group, keywords: tools })),
    languages: profile.languages,
    projects: publicProjects.map((project) => ({
      name: project.title,
      description: project.description,
      type: project.type,
      roles: project.role ? [project.role] : undefined,
      highlights: project.highlights,
      entity: project.madeFor,
      keywords: project.stack,
      url: project.href,
    })),
    publications: publicWriting.map((item) => ({
      name: item.title,
      publisher: item.venue,
      releaseDate: String(item.year),
      url: item.href,
      summary: item.summary,
    })),
    meta: { canonical: new URL("resume.json", site).href },
  };
}

// schema.org description of the person, for search engines and AI search.
export function personJsonLd(site: URL) {
  const currentJob = jobs.find((job) => !job.end);
  const schools = [...new Set(degrees.map((item) => item.school))];
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: site.href,
    jobTitle: profile.role,
    description: profile.summary,
    address: {
      "@type": "PostalAddress",
      addressLocality: splitFirst(profile.location)[0],
      addressCountry: profile.countryCode,
    },
    worksFor: currentJob && { "@type": "Organization", name: splitFirst(currentJob.company)[0] },
    alumniOf: schools.map((name) => ({ "@type": "CollegeOrUniversity", name })),
    knowsLanguage: profile.languages.map(({ language }) => language),
    knowsAbout: profile.skills.flatMap(({ tools }) => tools),
    sameAs: profile.links.map((link) => link.href),
  };
}
