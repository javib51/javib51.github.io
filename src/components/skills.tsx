import { skills } from "@/lib/content";
import Section from "@/components/section";

const Skills = () => (
  <Section id="skills" index="04" heading="Skills">
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {skills.map((group) => (
        <div
          key={group.group}
          className="rounded-lg border border-border bg-card/85 p-5 shadow-sm shadow-stone-200/80"
        >
          <h3 className="text-sm font-bold tracking-tight">{group.group}</h3>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {group.items.map((item) => (
              <span
                key={item}
                className="rounded-md border border-primary/15 bg-primary/10 px-2 py-1 text-xs leading-relaxed text-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </Section>
);

export default Skills;
