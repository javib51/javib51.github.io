import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/content";
import Section from "@/components/section";

const Projects = () => (
  <Section id="projects" index="03" heading="Selected work">
    <div className="mt-10 grid gap-5 md:grid-cols-3">
      {projects.map((project) => {
        const Card = project.href ? "a" : "article";
        return (
          <Card
            key={project.title}
            {...(project.href ? { href: project.href, target: "_blank", rel: "noreferrer" } : {})}
            className="group flex flex-col rounded-lg border border-border bg-card/85 p-6 shadow-sm shadow-stone-200/80 transition-colors hover:border-primary/40 hover:bg-card"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base font-bold tracking-tight">{project.title}</h3>
              {project.href ? (
                <ArrowUpRight
                  className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              ) : null}
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-primary/15 bg-primary/10 px-2.5 py-1 text-xs font-medium text-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Card>
        );
      })}
    </div>
  </Section>
);

export default Projects;
