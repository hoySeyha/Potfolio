import type { Metadata } from "next";
import { ProfileSectionCard } from "@/components/ProfileSectionCard";

export const metadata: Metadata = { title: "About Me" };

const technologies = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "React Query",
  "Zustand",
  "Git",
];

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <ProfileSectionCard
        eyebrow="Welcome to my career website"
        title="Hi, I'm Seyha"
        subtitle="I'm a frontend engineer"
        image={{ src: "/images/about-intro.svg", alt: "Illustration of a developer at work" }}
        imageSide="right"
      >
        <p>
          I build the part of the web that people see and use. My work is turning designs into fast,
          accessible and responsive interfaces that work well on every screen size, from phones to
          large monitors.
        </p>
        <p>
          I care about clean, maintainable code, good user experience and close collaboration with
          designers and backend engineers, so features ship reliably and keep working as the product
          grows.
        </p>
      </ProfileSectionCard>

      <ProfileSectionCard
        eyebrow="PROFILE"
        title="Technology"
        image={{ src: "/images/about-technology.svg", alt: "Illustration of frontend tools" }}
        imageSide="left"
      >
        <p>
          I work with the modern frontend stack: TypeScript and React for building components,
          Next.js for routing and server rendering, and Tailwind CSS for consistent, responsive
          styling.
        </p>
        <p>
          For data and state I use React Query to fetch and cache server data and Zustand for client
          state, with React Hook Form for forms and validation. I test with Vitest and Testing
          Library and keep code quality steady with ESLint, Prettier and Git.
        </p>
        <ul className="flex flex-wrap gap-2 pt-1" aria-label="Technologies">
          {technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>
      </ProfileSectionCard>
    </div>
  );
}
