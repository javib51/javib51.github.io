import { education, languages, skills } from "@/lib/content";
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

    <div className="mt-16 grid gap-x-12 gap-y-10 sm:grid-cols-2">
      <div>
        <h3 className="text-sm font-semibold tracking-tight">Education</h3>
        <div className="mt-3 space-y-4">
          {education.map((item) => (
            <div key={`${item.school}-${item.degree}`}>
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                {item.degree}
              </p>
              <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
                {item.school} · {item.period}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-sm font-semibold tracking-tight">Languages</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
          {languages.map((lang) => `${lang.language} (${lang.level})`).join("  ·  ")}
        </p>
      </div>
    </div>
  </Section>
);

export default Skills;
