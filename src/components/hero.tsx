import { profile } from "@/lib/content";

const Hero = () => (
  <section id="top" className="mx-auto grid w-full max-w-5xl gap-12 px-6 pb-16 pt-20 md:grid-cols-[1fr_280px] md:items-center md:pb-24 md:pt-32">
    <div>
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
        {profile.tagline}
      </span>

      <h1 className="mt-7 text-5xl font-semibold tracking-tight text-balance sm:text-6xl md:text-7xl">
        {profile.name}
        <span className="text-primary">.</span>
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
        {profile.intro}
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <a
          href="#connect"
          className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Get in touch
        </a>
        <a
          href="#projects"
          className="rounded-full border border-border bg-card px-6 py-2.5 text-sm font-medium transition-colors hover:border-primary/40"
        >
          View projects
        </a>
      </div>
    </div>

    <div className="relative mx-auto w-full max-w-[240px] md:mx-0">
      <img
        src={profile.photo}
        alt={`${profile.name}, ${profile.role}`}
        className="aspect-square w-full rounded-lg border border-border bg-card object-cover shadow-md"
      />
      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
        {profile.role} at {profile.company}
      </p>
    </div>
  </section>
);

export default Hero;
