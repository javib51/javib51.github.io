import { profile } from "@/lib/content";

const Hero = () => (
  <section id="top" className="mx-auto grid w-full max-w-5xl gap-12 px-6 pb-16 pt-20 md:grid-cols-[1fr_280px] md:items-center md:pb-24 md:pt-32">
    <div>
      <h1 className="text-5xl font-bold tracking-tight text-balance text-foreground sm:text-6xl md:text-7xl">
        {profile.name}
        <span className="text-primary">.</span>
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
        {profile.intro}
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <a
          href="#connect"
          className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow-sm shadow-primary/20 transition-opacity hover:opacity-90"
        >
          Get in touch
        </a>
        <a
          href="#projects"
          className="rounded-full border border-border bg-card/90 px-6 py-2.5 text-sm font-medium transition-colors hover:border-primary/50 hover:bg-secondary"
        >
          View projects
        </a>
      </div>
    </div>

    <div className="relative mx-auto w-full max-w-[240px] rounded-lg border border-border bg-card/80 p-3 shadow-lg shadow-stone-200/80 md:mx-0">
      <img
        src={profile.photo}
        alt={`${profile.name}, ${profile.role}`}
        className="aspect-square w-full rounded-md border border-border bg-card object-cover"
      />
    </div>
  </section>
);

export default Hero;
