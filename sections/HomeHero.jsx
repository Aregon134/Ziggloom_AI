import agency from "@/content/Agency.json";
import projects from "@/content/PortfolioItems.json";
import { SmokeCanvas } from "@/components/SmokeCanvas";

export function HomeHero() {
  const [project] = projects;
  return (
    <>
      <section
        aria-labelledby="hero-heading"
        className="j5buJW_variable uBJf4W_variable home-hero relative z-[1] flex flex-col bg-ink-950 px-0.5 pb-0.5 pt-[61px] sm:px-1.5 sm:pb-1.5 xl:h-[100svh] xl:min-h-[720px]"
      >
        <div className="relative isolate flex flex-1 flex-col overflow-hidden rounded-[16px] bg-ink-0 px-[18px] pb-[35px] pt-[55px] text-ink-1000 sm:rounded-[25px] sm:px-[34px] sm:pb-10 sm:pt-12 xl:pb-[52px] xl:pt-[70px]">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="hero-ground absolute inset-0" />
            <picture>
              <source
                media="(min-width: 1280px)"
                srcSet="/images/hero/smoke-wide.2026-10-29.webp"
                width={1920}
                height={1080}
              />
              <img
                src="/images/hero/smoke-tall.2026-10-29.webp"
                width={780}
                height={1520}
                alt=""
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 size-full object-cover"
              />
            </picture>
            <SmokeCanvas />
            <div className="hero-shade absolute inset-0" />
            <div className="absolute inset-x-[34px] top-[55.1%] hidden justify-between xl:flex">
              <svg
                viewBox="0 0 16 16"
                className="size-4 text-ink-1000/40"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.2}
              >
                <path d="M8 1v14M1 8h14" />
              </svg>
              <svg
                viewBox="0 0 16 16"
                className="size-4 text-ink-1000/40"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.2}
              >
                <path d="M8 1v14M1 8h14" />
              </svg>
              <svg
                viewBox="0 0 16 16"
                className="size-4 text-ink-1000/40"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.2}
              >
                <path d="M8 1v14M1 8h14" />
              </svg>
              <svg
                viewBox="0 0 16 16"
                className="size-4 text-ink-1000/40"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.2}
              >
                <path d="M8 1v14M1 8h14" />
              </svg>
              <span />
            </div>
          </div>
          <div className="grid gap-[46px] sm:gap-10 xl:grid-cols-4 xl:items-center xl:gap-0">
            <div
              aria-hidden="true"
              className="relative w-fit pb-[4.5vw] xl:col-span-3 xl:pb-[2.6vw]"
            >
              <p className="hero-wm" style={{ mixBlendMode: "normal" }}>
                <span className="hero-wm-solid">
                  <span>{agency.name.toLowerCase()}</span>
                </span>
                <span className="hero-wm-base">
                  <span>{agency.name.toLowerCase()}</span>
                </span>
              </p>
              <p className="hero-script hero-in absolute bottom-0 right-[1%] translate-y-[8%] whitespace-nowrap font-[family-name:var(--font-script)] leading-none text-accent">
                {agency.tagline}
              </p>
            </div>
            <ul className="grid justify-items-end gap-2.5 text-right text-[0.9375rem] font-semibold leading-[1.2] tracking-[-0.04em] sm:text-[1.0625rem] xl:col-start-4 xl:mt-[5.63vw] xl:self-start xl:justify-items-start xl:gap-3 xl:text-left xl:text-[1.125rem]">
              <li className="hero-in" style={{ "--i": 0 }}>
                <a
                  href="/services/web-design"
                  className="transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-60"
                >
                  Web Design and Development
                </a>
              </li>
              <li className="hero-in" style={{ "--i": 1 }}>
                <a
                  href="/services/shopify"
                  className="transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-60"
                >
                  Shopify and E-commerce
                </a>
              </li>
              <li className="hero-in" style={{ "--i": 2 }}>
                <a
                  href="/services/seo"
                  className="transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-60"
                >
                  SEO and GEO
                </a>
              </li>
              <li className="hero-in" style={{ "--i": 3 }}>
                <a
                  href="/ai"
                  className="transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-60"
                >
                  AI and Workflow Automation
                </a>
              </li>
            </ul>
          </div>
          <div className="zg-hero-base hero-in" style={{ "--i": 4 }}>
            <div>
              <h1 id="hero-heading">
                Websites and Shopify stores,{" "}
                <span>with automated follow-up for enquiries and orders.</span>
              </h1>
              <div className="zg-actions">
                <a href="#contact" className="zg-pill">
                  Start a project
                </a>
                <a href="/pricing/" className="zg-link">
                  See pricing
                </a>
              </div>
            </div>
            <a href={`/portfolio/${project.id}/`} className="zg-teaser">
              <img src={project.thumbnail} width="260" height="260" alt="" />
              <span>
                <small>Featured client project</small>
                <strong>{project.title}</strong>
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
