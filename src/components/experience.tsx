import { experience } from "@/lib/content";
import Section from "@/components/section";

const Experience = () => (
  <Section id="experience" index="02" heading="Experience">
    <div className="mt-10 divide-y divide-border overflow-hidden rounded-lg border border-border bg-card/75 shadow-sm shadow-stone-200/70">
      {experience.map((job) => (
        <div
          key={`${job.company}-${job.role}`}
          className="grid gap-3 p-6 md:grid-cols-[150px_1fr] md:gap-10 md:p-8"
        >
          <div className="md:pt-0.5">
            <span className="inline-flex rounded-md border border-primary/15 bg-primary/10 px-3 py-1.5 font-mono text-xs font-medium text-foreground">
              {job.period}
            </span>
          </div>
          <div>
            <h3 className="text-lg font-bold tracking-tight">
              {job.role}
              <span className="font-normal text-muted-foreground"> · {job.company}</span>
            </h3>
            <ul className="mt-4 space-y-2.5">
              {job.points.map((point) => (
                <li key={point.slice(0, 32)} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
                  <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  </Section>
);

export default Experience;
