import { Footer } from "@/sections/Footer";
import { HeaderBar } from "@/components/HeaderBar";
import { PortfolioCards } from "@/sections/PortfolioCards";
import agency from "@/content/Agency.json";
import navigation from "@/content/Navigation.json";

export const metadata = {
  title: "Client Projects | Ziggloom",
  description:
    "Explore Ziggloom’s client work, including Shopify design and development for The Phone Cart, an Indian phone accessories store.",
};

export default function Portfolio() {
  return (
    <>
      <HeaderBar nav={navigation} site={agency} />
      <main id="main" className="v3 flex-1 zg-paper zg-index">
        <div className="zg-index-head">
          <h1>
            Projects<span>.</span>
          </h1>
          <a href="/#contact" className="zg-link">
            Start a project
          </a>
        </div>
        <PortfolioCards />
      </main>
      <Footer />
    </>
  );
}
