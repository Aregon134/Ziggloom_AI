import { AboutProcess } from "@/sections/AboutProcess";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/sections/Footer";
import { HeaderBar } from "@/components/HeaderBar";
import agency from "@/content/Agency.json";
import navigation from "@/content/Navigation.json";

export const metadata = {
  title: "About Ziggloom | Web Design, Shopify and Automation",
  description:
    "How Ziggloom plans websites, builds online stores and connects the work that happens after a customer gets in touch.",
};

export default function About() {
  return (
    <>
      <HeaderBar nav={navigation} site={agency} />
      <main id="main" className="v3 flex-1">
        <section className="zg-paper zg-index">
          <div className="zg-index-head">
            <h1>
              About us<span>.</span>
            </h1>
          </div>
          <div className="zg-story zg-about">
            <h2>What happens after the click?</h2>
            <div>
              <p>
                Ziggloom is a web design and automation studio. We build
                websites and Shopify stores, then connect them to the tools you
                use to run your business.
              </p>
              <p>
                For a shop, we start with how someone finds the right product.
                For a service business, we follow an enquiry from the first form
                submission to a booked appointment. That tells us which pages to
                build and which steps to automate.
              </p>
              <div className="zg-actions">
                <a className="zg-pill" href="/portfolio/">
                  See client work
                </a>
                <a className="zg-link" href="/how-we-work/">
                  How we work
                </a>
              </div>
            </div>
          </div>
        </section>
        <AboutProcess />
        <ContactForm site={agency} />
      </main>
      <Footer />
    </>
  );
}
