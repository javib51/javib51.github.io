import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import type { ComponentType } from "react";
import { connect } from "@/lib/content";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  Email: Mail,
  LinkedIn: Linkedin,
  GitHub: Github,
};

const Connect = () => (
  <section id="connect" className="mx-auto w-full max-w-5xl scroll-mt-20 px-6 py-20 md:py-28">
    <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">06 — Connect</p>
    <h2 className="mt-4 text-4xl font-semibold tracking-tight text-balance md:text-6xl">
      Let&rsquo;s talk.
    </h2>
    <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{connect.sub}</p>

    <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card">
      {connect.links.map((link) => {
        const Icon = icons[link.label] ?? ArrowUpRight;
        const isExternal = link.href.startsWith("http");
        return (
          <a
            key={link.label}
            href={link.href}
            {...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})}
            className="group flex items-center gap-4 border-b border-border p-5 transition-colors last:border-b-0 hover:bg-accent md:p-6"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-colors group-hover:bg-card">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium text-muted-foreground">{link.label}</span>
              <span className="block truncate text-base font-medium md:text-lg">{link.value}</span>
            </span>
            <ArrowUpRight
              className="h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
              aria-hidden="true"
            />
          </a>
        );
      })}
    </div>
  </section>
);

export default Connect;
