import { about } from "@/lib/content";
import Section from "@/components/section";

const About = () => (
  <Section id="about" index="01" heading="About">
    <h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight text-balance md:text-4xl">
      {about.heading}
    </h2>
    <div className="mt-8 max-w-2xl space-y-5">
      {about.paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 32)} className="text-base leading-relaxed text-muted-foreground md:text-lg">
          {paragraph}
        </p>
      ))}
    </div>
  </Section>
);

export default About;
