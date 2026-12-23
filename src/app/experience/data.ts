export type Experience = {
  company: string;
  role: string;
  /** e.g. "Jan 2023 – Present" */
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  technologies: string[];
};

export const yearsOfExperience = 4;

// TODO: replace the placeholder companies below with your real work history (newest first).
export const experiences: Experience[] = [
  {
    company: "Company name 1",
    role: "Frontend Engineer",
    period: "2024 – Present",
    location: "Phnom Penh, Cambodia",
    summary:
      "Build and maintain the company's web applications, turning designs into responsive, accessible interfaces.",
    highlights: [
      "Built new features end to end with Next.js and TypeScript.",
      "Created reusable UI components shared across the product.",
      "Connected the frontend to REST APIs with React Query for fetching and caching.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "React Query", "Zustand"],
  },
  {
    company: "Company name 2",
    role: "Frontend Developer",
    period: "2022 – 2024",
    location: "Phnom Penh, Cambodia",
    summary:
      "Developed customer-facing dashboards and admin tools, working closely with designers and backend engineers.",
    highlights: [
      "Implemented complex forms with validation using React Hook Form.",
      "Improved page load time by splitting code and optimizing images.",
      "Reviewed code and helped set up linting and formatting rules for the team.",
    ],
    technologies: ["React", "TypeScript", "Redux", "Ant Design", "Axios"],
  },
  {
    company: "Company name 3",
    role: "Junior Frontend Developer",
    period: "2021 – 2022",
    location: "Phnom Penh, Cambodia",
    summary:
      "Started my career building responsive web pages and learning modern frontend practices.",
    highlights: [
      "Converted Figma designs into pixel-accurate, responsive pages.",
      "Fixed UI bugs and cross-browser issues.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "React", "Bootstrap", "Git"],
  },
];
