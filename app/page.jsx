import { AboutProcess } from "@/sections/AboutProcess";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/sections/Footer";
import { HeaderBar } from "@/components/HeaderBar";
import { HeaderSurfaceSentinel } from "@/components/HeaderBar";
import { HomeFaq } from "@/sections/HomeFaq";
import { HomeHero } from "@/sections/HomeHero";
import { HomeHiddenCost } from "@/sections/HomeHiddenCost";
import { HomeLatest } from "@/sections/HomeLatest";
import { HomeServices } from "@/sections/HomeServices";
import { HomeWork } from "@/sections/HomeWork";
import { HowWeWorkPricing } from "@/sections/HowWeWorkPricing";
import dataAgency from "@/content/Agency.json";

import dataNavigation from "@/content/Navigation.json";
export const metadata = {
  title: "Ziggloom | Web Design, Shopify & AI Automation",
  description:
    "Ziggloom designs websites and Shopify stores and automates customer follow-up. Explore The Phone Cart, compare fixed prices or start a project.",
};
export default function Page() {
  return (
    <>
      <HeaderBar nav={dataNavigation} site={dataAgency} />
      <main id="main" className="v3 flex-1">
        <HomeHero />
        <HeaderSurfaceSentinel />
        <HomeWork />
        <HomeServices />
        <AboutProcess />
        <HomeHiddenCost />
        <HowWeWorkPricing />
        <HomeFaq />
        <HomeLatest />
        <ContactForm site={dataAgency} />
      </main>
      <Footer />
    </>
  );
}
