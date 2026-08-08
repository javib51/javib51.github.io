import { profile } from "@/lib/content";

const SiteFooter = () => (
  <footer className="border-t border-border">
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {new Date().getFullYear()} {profile.name}.
      </p>
      <a href="#top" className="transition-colors hover:text-foreground">
        Back to top &uarr;
      </a>
    </div>
  </footer>
);

export default SiteFooter;
