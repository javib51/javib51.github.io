import { Github, Linkedin, Mail } from "lucide-react";
import type { ComponentType } from "react";
import { connect } from "@/lib/content";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  Email: Mail,
  LinkedIn: Linkedin,
  GitHub: Github,
};

const Connect = () => (
  <section id="connect" className="mx-auto w-full max-w-5xl scroll-mt-20 px-6 py-20 md:py-28">
    <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary/90">06 — Connect</p>
    <h2 className="mt-4 text-4xl font-bold tracking-tight text-balance md:text-6xl">
      Let&rsquo;s talk.
    </h2>
    <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{connect.sub}</p>

    <div className="mt-12 flex flex-wrap gap-3">
      {connect.links.map((link) => {
        const Icon = icons[link.label] ?? Mail;
        const isExternal = link.href.startsWith("http");
        return (
          <a
            key={link.label}
            href={link.href}
            {...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})}
            aria-label={link.value}
            className="group inline-flex min-w-28 items-center justify-center gap-2 rounded-lg border border-border bg-card/85 px-4 py-3 text-sm font-medium shadow-sm shadow-stone-200/80 transition-colors hover:border-primary/40 hover:bg-secondary"
          >
            <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>{link.label}</span>
          </a>
        );
      })}
    </div>
  </section>
);

export default Connect;
