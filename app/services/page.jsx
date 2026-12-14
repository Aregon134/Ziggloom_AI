import { AboutProcess } from "@/sections/AboutProcess";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/sections/Footer";
import { HeaderBar } from "@/components/HeaderBar";
import { HomeFaq } from "@/sections/HomeFaq";
import { ServicesSection2 } from "@/sections/ServicesSection2";
import { ServicesServicesTitle } from "@/sections/ServicesServicesTitle";
import dataAgency from "@/content/Agency.json";
import dataNavigation from "@/content/Navigation.json";

export const metadata = {
  title: "Web Design, Shopify, SEO and Automation Services | Ziggloom",
  description:
    "Explore Ziggloom’s services for websites and online stores, from design and development to search, marketing, automation and ongoing care.",
};
export default function Page() {
  return (
    <>
      <HeaderBar nav={dataNavigation} site={dataAgency} />
      <main id="main" className="v3 flex-1">
        <ServicesServicesTitle />
        <ServicesSection2 />
        <AboutProcess />
        <HomeFaq />
        <ContactForm site={dataAgency} />
      </main>
      <Footer />
    </>
  );
}
