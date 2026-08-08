import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  index: string;
  heading: string;
  children: ReactNode;
};

const Section = ({ id, index, heading, children }: SectionProps) => (
  <section id={id} className="mx-auto w-full max-w-5xl scroll-mt-20 px-6 py-16 md:py-24">
    <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary/90">
      {index} — {heading}
    </p>
    {children}
  </section>
);

export default Section;
