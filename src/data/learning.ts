export type Course = {
  // Leave out if unknown.
  year?: number;
  title: string;
  provider: string;
  href?: string;
  linkLabel?: string;
  sample?: boolean;
};

export type Meetup = {
  // Shown as written, for example "Oct 2026". Leave out if unknown.
  date?: string;
  title: string;
  organizer: string;
  href?: string;
  sample?: boolean;
};

// Udemy shows lower progress for some of these because the courses changed after they were finished.
// Udemy does not show the year, add it if you know it.
export const courses: Course[] = [
  {
    year: 2026,
    title: "Minutový řečník",
    provider: "Public speaking training",
  },
  {
    year: 2026,
    title: "AWS Cloud Practitioner Essentials",
    provider: "AWS Skill Builder",
    href: "https://skillbuilder.aws/learn/94T2BEN85A/aws-cloud-practitioner-essentials/8D79F3AVR7",
    linkLabel: "Course page",
  },
  {
    title: "Learn ReactJS with Webpack 4, Babel 7, and Material Design",
    provider: "Udemy, Creative Tim",
  },
  {
    title: "Advanced and Object Oriented JavaScript and ES6",
    provider: "Udemy, Bharath Thippireddy",
  },
  {
    title: "JavaScript Algorithms and Data Structures Masterclass",
    provider: "Udemy, Colt Steele",
  },
  {
    title: "Typescript with modern React (i.e. hooks, context, suspense)",
    provider: "Udemy, Richard Oliver Bray",
  },
  {
    title: "React with Redux, React-Router, Hooks and Auth0",
    provider: "Udemy, Mohammad Iqbal",
  },
  {
    title: "Coding and testing an authentication API [NodeJs + Cypress]",
    provider: "Udemy, Nikolay Advolodkin",
  },
  {
    title: "The Complete Flutter App Development Course for Android, iOS",
    provider: "Udemy, Smartherd",
  },
  {
    title: "Hyperledger Fabric 2.x Network Design & Setup",
    provider: "Udemy, Rajeev Sakhuja",
  },
];

// From the Meetup.com list of past events, tech events only.
export const meetups: Meetup[] = [
  {
    date: "Oct 2026",
    title: "React Brno #2",
    organizer: "React Brno",
    href: "https://guild.host/events/react-brno-2-503xif",
  },
  {
    date: "Apr 2026",
    title: "React Brno #1",
    organizer: "React Brno",
    href: "https://guild.host/events/react-brno-1-qwwkiw",
  },
  { date: "Mar 2026", title: "Březnový meetup", organizer: "Frontendisti.cz, Brno" },
  { date: "Mar 2026", title: "Mobile Lightning Talks", organizer: "STRV Meetups, Brno" },
  { date: "Feb 2026", title: "Building with GenAI & Autonomous Agents", organizer: "Brno AWS User Group" },
  { date: "Jan 2026", title: "Build a marketing AI agent with n8n & Slack", organizer: "Le Wagon Berlin, online" },
  { date: "Jan 2026", title: "AWS re:Invent re:Cap 2025", organizer: "Nürnberg AWS User Group, hybrid" },
  { date: "Mar 2025", title: "Březnový meetup", organizer: "Frontendisti.cz, Brno" },
  { date: "Oct 2022", title: "How to Design Complex Async Apps", organizer: "ReactiveMeetups Brno, online" },
  { date: "May 2022", title: "How to Design Complex Async Apps", organizer: "ReactiveMeetups Brno, online" },
  { date: "Feb 2020", title: "React Native Web and leveraging Chrome DevTools", organizer: "ReactJS Oslo Meetup" },
  { date: "Jan 2020", title: "Monorepo with React Native and Custom React renderer", organizer: "ReactJS Oslo Meetup" },
  { date: "Nov 2019", title: "Animations with React and React Native for macOS at Microsoft", organizer: "ReactJS Oslo Meetup" },
  { date: "Nov 2019", title: "Mobile Era 2019 Retro", organizer: "Mobile Meetup Oslo" },
  { date: "Jun 2019", title: "Automated Testing", organizer: "DevStaff, Crete" },
  { date: "Apr 2019", title: "Infrastruktura v kódu, *dev 04: showtime", organizer: "Brno Fullstack Developers" },
  { date: "Apr 2019", title: "Minikonference duben", organizer: "Frontendisti.cz, Brno" },
  { date: "Mar 2019", title: "Hospodský sraz: Mikroanimace pro lepší UX webu", organizer: "Frontendisti.cz, Brno" },
  { date: "Sep 2018", title: "Be more JS s03e06", organizer: "Be more JS" },
];
