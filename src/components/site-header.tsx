import { navLinks, profile } from "@/lib/content";

const SiteHeader = () => (
  <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-xl">
    <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6">
      <a href="#top" className="text-[15px] font-semibold tracking-tight">
        {profile.name}
        <span className="text-primary">.</span>
      </a>

      <nav className="hidden items-center gap-8 md:flex">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#connect"
          className="rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground shadow-sm shadow-primary/20 transition-opacity hover:opacity-90"
        >
          Connect
        </a>
      </nav>

      <a
        href="#connect"
        className="rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground shadow-sm shadow-primary/20 md:hidden"
      >
        Connect
      </a>
    </div>
  </header>
);

export default SiteHeader;
