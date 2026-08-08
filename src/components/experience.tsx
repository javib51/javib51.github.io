import { experience } from "@/lib/content";
import Section from "@/components/section";

const Experience = () => (
  <Section id="experience" index="02" heading="Experience">
    <div className="mt-10 divide-y divide-border border-y border-border">
      {experience.map((job) => (
        <div
          key={`${job.company}-${job.role}`}
          className="grid gap-3 py-8 md:grid-cols-[150px_1fr] md:gap-10"
        >
          <p className="font-mono text-sm text-muted-foreground">{job.period}</p>
          <div>
            <h3 className="text-lg font-semibold tracking-tight">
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
