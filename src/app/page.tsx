import { SiteHeader } from "@/components/site/site-header";
import { Hero } from "@/components/site/hero";
import { Categories } from "@/components/site/categories";
import { Showcase } from "@/components/site/showcase";
import { About } from "@/components/site/about";
import { Faq } from "@/components/site/faq";
import { Contact } from "@/components/site/contact";
import { SiteFooter } from "@/components/site/site-footer";
import { RevealObserver } from "@/components/site/reveal-observer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-warmwhite">
      <RevealObserver />
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <Categories />
        <Showcase />
        <About />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
