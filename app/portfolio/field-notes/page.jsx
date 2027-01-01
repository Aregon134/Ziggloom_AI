import { HeaderBar } from "@/components/HeaderBar";
import { Footer } from "@/sections/Footer";
import agency from "@/content/Agency.json";
import nav from "@/content/Navigation.json";
import projects from "@/content/PortfolioItems.json";
import styles from "../case.module.css";

const project = projects.find((item) => item.id === "field-notes");
const category = { client: "Client", own: "Studio work", concept: "Concept" }[project.kind];
export const metadata = {
  title: project.title + " — " + category + " | Ziggloom",
  description: project.summary,
};

export default function Page() {
  return (
    <>
      <HeaderBar nav={nav} site={agency} brandMark={agency.brandMark} />
      <main id="main" className={styles.case}>
        <header className={styles.title}>
          <a href="/portfolio/">← All projects</a>
          <h1>{project.title}.</h1>
          <p>{project.summary}</p>
        </header>
        <figure className={styles.cover}>
          <picture>
            <source media="(max-width: 600px)" srcSet={project.mobile} />
            <img src={project.cover} alt={project.desktopAlt} fetchPriority="high" />
          </picture>
        </figure>
        <section className={styles.chapter}>
          <h2>The project</h2>
          <div>
            <p className={styles.lead}>{project.brief}</p>
            <dl className={styles.facts}>
              <div><dt>Category</dt><dd>{category}</dd></div>
              <div><dt>Year</dt><dd>{project.year}</dd></div>
              <div><dt>Discipline</dt><dd>{project.sector}</dd></div>
              <div><dt>Website</dt><dd><a href={project.siteUrl}>View live website</a></dd></div>
            </dl>
          </div>
        </section>
        <section className={styles.chapter}>
          <h2>How it works</h2>
          <div className={styles.decisions}>
            {project.details.map(({ heading, body }) => (
              <div key={heading}><h3>{heading}</h3><p>{body}</p></div>
            ))}
          </div>
        </section>
        <div className={styles.gallery}>
          <figure>
            <img src={project.cover} alt={project.desktopAlt} loading="lazy" />
            <figcaption>{project.desktopAlt}</figcaption>
          </figure>
          <figure>
            <img src={project.mobile} alt={project.mobileAlt} loading="lazy" />
            <figcaption>{project.mobileAlt}</figcaption>
          </figure>
        </div>
        <a className={styles.visit} href={project.siteUrl}>Visit {project.title}</a>
      </main>
      <Footer />
    </>
  );
}
