import { HeaderBar } from "@/components/HeaderBar";
import { Footer } from "@/sections/Footer";
import { ProjectLinks } from "@/sections/PortfolioCards";
import projects from "@/content/PortfolioItems.json";
import agency from "@/content/Agency.json";
import navigation from "@/content/Navigation.json";

const project = projects.find(({ id }) => id === "the-phone-cart");
const images = `/images/work/${project.id}`;

export const metadata = {
  title: `${project.title} | Shopify Design and Development | Ziggloom`,
  description:
    "Ziggloom designed and developed The Phone Cart’s Shopify store for shoppers in India. Explore the storefront, mobile catalogue and live shop.",
};

export default function PhoneCart() {
  return (
    <>
      <HeaderBar nav={navigation} site={agency} />
      <main id="main" className="v3 flex-1 zg-paper zg-case">
        <a href="/portfolio/" className="zg-back">
          All projects
        </a>
        <header className="zg-case-head">
          <div className="zg-eyebrow">Client project</div>
          <h1>
            {project.title}
            <span>.</span>
          </h1>
          <div className="zg-case-intro">
            <p>
              We designed and developed a Shopify store for The Phone Cart, an
              Indian retailer of phone cases and accessories.
            </p>
            <ProjectLinks project={project} detail />
          </div>
        </header>
        <figure>
          <div className="zg-stage">
            <div className="zg-desktop">
              <div aria-hidden="true">
                <i></i>
                <i></i>
                <i></i>
                <span>thephonecart.com</span>
              </div>
              <img
                src={`${images}/storefront.webp`}
                width="1548"
                height="777"
                fetchPriority="high"
                alt="The Phone Cart storefront with separate iPhone and Samsung collections above its campaign image"
              />
            </div>
            <div className="zg-mobile">
              <img
                src={`${images}/catalogue.webp`}
                width="494"
                height="775"
                alt="Mobile shopping view showing cases, model names and prices in rupees in a two-column grid"
              />
            </div>
          </div>
          <figcaption>Desktop storefront and mobile catalogue</figcaption>
        </figure>
        <dl className="zg-facts">
          <div>
            <dt>Our work</dt>
            <dd>{project.service}</dd>
          </div>
          <div>
            <dt>Industry</dt>
            <dd>{project.sector}</dd>
          </div>
          <div>
            <dt>Market</dt>
            <dd>{project.market}</dd>
          </div>
        </dl>
        <section className="zg-story" aria-labelledby="fit">
          <div>
            <h2 id="fit">Will it fit my phone?</h2>
            <p>
              A case for a Galaxy Z Flip won’t fit a Z Fold. Shoppers can start
              with their device in the main menu and go straight to the right
              collection. iPhone cases are grouped by series, too.
            </p>
            <p>
              Once they’ve picked a model, the mobile catalogue puts two designs
              side by side. Each photo sits above the product name and price, so
              shoppers can compare styles before opening a product page.
            </p>
            <a className="zg-link" href="/services/shopify/">
              Explore our Shopify services
            </a>
          </div>
          <figure>
            <img
              src={`${images}/fold.webp`}
              loading="lazy"
              width="533"
              height="533"
              alt="A polka-dot phone case with a beaded strap fitted around a folding phone’s hinge and cameras"
            />
            <figcaption>Product photo from The Phone Cart</figcaption>
          </figure>
        </section>
        <section className="zg-next" aria-labelledby="next-project">
          <h2 id="next-project">Planning an online store?</h2>
          <a className="zg-pill" href="/#contact">
            Start a project
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
