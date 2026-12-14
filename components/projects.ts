export type Project = {
  name: string;
  domain: string;
  url: string;
  mark: string;
  colour: string;
  radius: string;
  sector: string;
  summary: string;
  build: string;
};

export const PROJECTS: Project[] = [
  {
    name: "Rigvedit",
    domain: "rigvedit.com",
    url: "https://rigvedit.com",
    mark: "Rv",
    colour: "#b9ceff",
    radius: "50%",
    sector: "Learning platform",
    summary:
      "A study and practice environment built around structured content, learner progress and fast, accessible reading.",
    build: "React · Node.js · MongoDB",
  },
  {
    name: "SecretSSM",
    domain: "secretssm.com",
    url: "https://secretssm.com",
    mark: "Ss",
    colour: "#f0ae96",
    radius: "8%",
    sector: "Security services",
    summary:
      "A security operations site with clear service positioning, enquiry handling and a dashboard-driven admin workflow.",
    build: "Next.js · REST APIs · Cloud deployment",
  },
  {
    name: "Secret Key Academy",
    domain: "secretkeyacademy.it",
    url: "https://secretkeyacademy.it",
    mark: "Sk",
    colour: "#c4ff61",
    radius: "25%",
    sector: "Education",
    summary:
      "An academy platform pairing course discovery with enrolment flows and structured learning material delivery.",
    build: "React · Node.js · Express",
  },
  {
    name: "InfoSecHire",
    domain: "infosechire.jobs",
    url: "https://infosechire.jobs",
    mark: "Ih",
    colour: "#d8b8ef",
    radius: "0%",
    sector: "Recruitment",
    summary:
      "A niche job board connecting security employers with vetted candidates through search, listings and applications.",
    build: "Next.js · MongoDB · REST APIs",
  },
];

export const MAILTO =
  "mailto:info.ubconcept@gmail.com?subject=Project%20enquiry%20for%20UBConcept";
