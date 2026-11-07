"use client";

import { SiteHeader } from "@/components/site/site-header";
import { Hero } from "@/components/site/hero";
import { Categories } from "@/components/site/categories";
import { Showcase } from "@/components/site/showcase";
import { About } from "@/components/site/about";
import { Contact } from "@/components/site/contact";
import { SiteFooter } from "@/components/site/site-footer";
import { useReveal } from "@/hooks/use-reveal";

export default function Home() {
  useReveal();

  return (
    <div className="flex min-h-screen flex-col bg-warmwhite">
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <Categories />
        <Showcase />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
