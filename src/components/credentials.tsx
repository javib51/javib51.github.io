import { education, languages } from "@/lib/content";
import Section from "@/components/section";

const Credentials = () => (
  <Section id="credentials" index="05" heading="Credentials">
    <div className="mt-10 space-y-5">
      <div className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-card/75 shadow-sm shadow-stone-200/70">
        {education.map((item) => (
          <div
            key={`${item.school}-${item.degree}`}
            className="grid gap-3 p-6 md:grid-cols-[150px_1fr] md:gap-10 md:p-8"
          >
            <div className="md:pt-0.5">
              <span className="inline-flex rounded-md border border-primary/15 bg-primary/10 px-3 py-1.5 font-mono text-xs font-medium text-foreground">
                {item.period}
              </span>
            </div>
            <div>
              <h3 className="text-lg font-bold tracking-tight">{item.degree}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                {item.school}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-border bg-card/75 p-6 shadow-sm shadow-stone-200/70">
        <h3 className="text-sm font-bold tracking-tight">Languages</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
          {languages.map((lang) => `${lang.language} (${lang.level})`).join("  ·  ")}
        </p>
      </div>
    </div>
  </Section>
);

export default Credentials;
