import SiteHeader from "@/components/site-header";
import Hero from "@/components/hero";
import About from "@/components/about";
import Experience from "@/components/experience";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import Credentials from "@/components/credentials";
import Connect from "@/components/connect";
import SiteFooter from "@/components/site-footer";

const Index = () => (
  <div className="min-h-screen">
    <SiteHeader />
    <main>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Credentials />
      <Connect />
    </main>
    <SiteFooter />
  </div>
);

export default Index;
