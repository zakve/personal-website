// Taken from the LinkedIn profile. Short roles of two or three months are left out.

export type Job = {
  // Shown as written, for example "Sep 2019–Oct 2022".
  period: string;
  // The same dates for resume.json, as "YYYY-MM". Leave `end` out for a current job.
  start: string;
  end?: string;
  role: string;
  company: string;
  summary?: string;
};

export type Degree = {
  period: string;
  // The same years for resume.json. Leave `end` out for studies in progress.
  start: string;
  end?: string;
  degree: string;
  school: string;
};

export const jobs: Job[] = [
  {
    period: "Feb 2023–now",
    start: "2023-02",
    role: "Full-stack Developer",
    company: "Purple Technology, Brno",
    summary:
      "I have the main responsibility for the client zone for traders. The frontend is React, React Native and Next.js in TypeScript; behind it are AWS serverless services (Lambda, Step Functions, Cognito), GraphQL and tRPC.",
  },
  {
    period: "Sep 2019–Oct 2022",
    start: "2019-09",
    end: "2022-10",
    role: "Frontend Team Lead",
    company: "UNISOT, Oslo",
    summary:
      "I joined as a frontend developer and led the frontend team from December 2019. I was responsible for the frontend codebase, set up a monorepo that shares code between the React and React Native apps and a Storybook component library, and led two developers.",
  },
  {
    period: "Nov 2017–May 2019",
    start: "2017-11",
    end: "2019-05",
    role: "IT Technician",
    company: "SBD Cíl",
    summary: "IT for a housing cooperative: the network, hardware and software, and its website.",
  },
  {
    period: "Sep 2017–Aug 2019",
    start: "2017-09",
    end: "2019-08",
    role: "Doctoral Researcher and Lecturer",
    company: "Brno University of Technology",
    summary: "I taught Management and Business Ethics, two semesters each.",
  },
  {
    period: "Dec 2015–Jun 2019",
    start: "2015-12",
    end: "2019-06",
    role: "Frontend Developer",
    company: "Allrisk, Brno",
    summary:
      "I designed and built internal web apps and a public mobile app: interfaces in Adobe XD and Figma, frontend in Vue.js, mobile in Flutter. I also led the team on the e-shop project.",
  },
  {
    period: "May–Dec 2015",
    start: "2015-05",
    end: "2015-12",
    role: "Graphic Designer",
    company: "Brno University of Technology",
  },
];

export const degrees: Degree[] = [
  {
    // TODO: LinkedIn gives July 2026 as the planned end. Change this once the PhD is finished.
    period: "Since 2022",
    start: "2022-09",
    degree: "PhD, System Engineering and Informatics",
    school: "Mendel University in Brno",
  },
  {
    period: "2017–2019",
    start: "2017",
    end: "2019",
    degree: "Doctoral studies, Economics and Management",
    school: "Brno University of Technology",
  },
  {
    period: "2016–2017",
    start: "2016",
    end: "2017",
    degree: "Master's degree, International Business and Management",
    school: "Hanze University of Applied Sciences, Groningen",
  },
  {
    period: "2014–2017",
    start: "2014",
    end: "2017",
    degree: "Ing. (Master's), Information Management",
    school: "Brno University of Technology",
  },
  {
    period: "2011–2014",
    start: "2011",
    end: "2014",
    degree: "Bachelor's degree, Economic Informatics",
    school: "Mendel University in Brno",
  },
];
