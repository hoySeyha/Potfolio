import type { Metadata } from "next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { experiences, yearsOfExperience, type Experience } from "./data";

export const metadata: Metadata = { title: "Experience" };

const allTechnologies = [...new Set(experiences.flatMap((job) => job.technologies))];

const summaryStats = [
  { label: "Years of experience", value: `${yearsOfExperience}+` },
  { label: "Companies", value: String(experiences.length) },
  { label: "Technologies used", value: String(allTechnologies.length) },
];

function TechList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {items.map((tech) => (
        <li
          key={tech}
          className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}

function ExperienceItem({ job }: { job: Experience }) {
  return (
    <li className="relative pl-8">
      <span
        aria-hidden
        className="absolute top-7 left-0 size-3 -translate-x-1/2 rounded-full border-2 border-background bg-sky-500"
      />
      <Card>
        <CardHeader>
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <CardTitle className="text-lg font-bold">{job.role}</CardTitle>
            <span className="text-sm text-muted-foreground">{job.period}</span>
          </div>
          <CardDescription className="font-medium text-foreground">
            {job.company}
            {job.location && <span className="text-muted-foreground"> · {job.location}</span>}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 text-sm">
          <p className="leading-relaxed text-muted-foreground">{job.summary}</p>
          <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
            {job.highlights.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <TechList items={job.technologies} label={`Technologies used at ${job.company}`} />
        </CardContent>
      </Card>
    </li>
  );
}

export default function ExperiencePage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
      <header className="flex flex-col gap-2">
        <p className="text-sm font-medium tracking-wide text-muted-foreground">EXPERIENCE</p>
        <h1 className="text-2xl font-bold tracking-tight">My work experience</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {yearsOfExperience} years building web applications as a frontend engineer, across{" "}
          {experiences.length} companies.
        </p>
      </header>

      <dl className="grid gap-4 sm:grid-cols-3">
        {summaryStats.map((stat) => (
          <Card key={stat.label} className="p-6">
            <dt className="text-sm text-muted-foreground">{stat.label}</dt>
            <dd className="text-3xl font-semibold">{stat.value}</dd>
          </Card>
        ))}
      </dl>

      <section className="flex flex-col gap-4" aria-labelledby="companies-heading">
        <h2 id="companies-heading" className="text-lg font-bold">
          Companies I&apos;ve worked at
        </h2>
        <ol className="ml-1.5 flex flex-col gap-6 border-l border-border">
          {experiences.map((job) => (
            <ExperienceItem key={`${job.company}-${job.period}`} job={job} />
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-4" aria-labelledby="tech-heading">
        <h2 id="tech-heading" className="text-lg font-bold">
          Technologies I&apos;ve used
        </h2>
        <TechList items={allTechnologies} label="All technologies" />
      </section>
    </div>
  );
}
