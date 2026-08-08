import { skills } from "@/lib/content";
import Section from "@/components/section";

const Skills = () => (
  <Section id="skills" index="04" heading="Skills">
    <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
      {skills.map((group) => (
        <div key={group.group}>
          <h3 className="text-sm font-semibold tracking-tight">{group.group}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            {group.items.join("  ·  ")}
          </p>
        </div>
      ))}
    </div>

  </Section>
);

export default Skills;
