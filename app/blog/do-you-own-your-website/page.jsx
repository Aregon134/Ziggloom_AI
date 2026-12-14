import { Footer } from "@/sections/Footer";
import { HeaderBar } from "@/components/HeaderBar";
import Image from "next/image";
import dataAgency from "@/content/Agency.json";
import dataNavigation from "@/content/Navigation.json";
export const metadata = {
  title: "Do you own your website? Questions to ask before you sign",
  description:
    "Who owns your domain, code and content decides how easily you can leave. The questions to ask a web designer before you sign anything.",
};
export default function Page() {
  return (
    <>
      <HeaderBar nav={dataNavigation} site={dataAgency} />
      <main id="main" className="v3 flex-1 bg-ink-950 text-ink-0">
        <article className="lg:grid lg:grid-cols-2">
          <div className="px-1.5 pt-[66px] lg:sticky lg:top-[60px] lg:self-start lg:pt-0">
            <div className="relative aspect-[605/834] w-full overflow-hidden rounded-[18px] bg-ink-900 lg:h-[min(834px,calc(100svh-66px))] lg:w-auto lg:rounded-[25px]">
              <Image
                src="/images/blog/do-you-own-your-website/post.2026-10-28-2.webp"
                alt="A leather folio with a contract and fountain pen, brass keys and a laptop showing a website, on a walnut desk."
                fill={true}
                sizes="(min-width: 1024px) 42vw, 100vw"
                quality={90}
                loading="eager"
                fetchPriority="high"
                className="object-cover"
              />
            </div>
          </div>
          <div className="px-gutter pb-[50px] pt-10 lg:pb-[190px] lg:pl-0 lg:pr-9 lg:pt-[402px]">
            <div className="max-w-[600px]">
              <p className="text-[0.75rem] font-medium tracking-[-0.04em] lg:text-[0.875rem]">
                <a
                  href="/blog"
                  className="text-ink-0/60 transition-colors duration-200 hover:text-ink-0"
                >
                  Blog
                </a>
                <span aria-hidden="true" className="mx-2 text-ink-0/30">
                  /
                </span>
                <time dateTime="2026-10-24">24 October 2026</time>
              </p>
              <h1 className="mt-5 text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.06em] [text-wrap:balance] lg:text-[3.75rem] lg:leading-[1.1]">
                Do you actually own your website? Questions to ask before you
                sign
              </h1>
              <p className="mt-5 max-w-[46ch] text-[1rem] font-medium leading-[1.3] tracking-[-0.04em] text-ink-0/60 lg:mt-[30px] lg:text-[1.125rem]">
                Who owns your domain, code and content decides how easily you
                can leave. The questions to ask a web designer before you sign
                anything.
              </p>
              <div className="mt-[30px] flex items-center gap-3.5 lg:mt-10">
                <a
                  href="/blog/"
                  className="text-sm underline underline-offset-4"
                >
                  More from the blog
                </a>
              </div>
            </div>
            <hr className="mt-10 border-ink-0/10 lg:mt-[60px]" />
            <div className="post-body mt-10 max-w-[600px] lg:mt-[60px]">
              <article>
                <p>
                  You own your website when the contract says ownership passes
                  to you, the domain is registered in your name, and you can
                  take your code and content with you if you leave. Paying for a
                  website doesn't, on its own, make it yours. The time to settle
                  this is before you sign, with a handful of plain questions.
                </p>
                <h2>When does the website become yours?</h2>
                <p>
                  In the UK, the person or company that creates a design or
                  writes code usually owns the copyright in it, and transferring
                  that copyright has to be done in writing. Paying the invoice
                  doesn't, by itself, transfer it. So the contract should say,
                  in plain words, that ownership passes to you, and when.
                </p>
                <p>Ask:</p>
                <ul>
                  <li>
                    When does ownership pass to me? On final payment, or at some
                    other point?
                  </li>
                  <li>
                    Is it ownership, or a licence to use the site for as long as
                    I keep paying?
                  </li>
                  <li>
                    Which parts aren't covered (fonts, stock photos, plugins,
                    themes), and what licences come with them?
                  </li>
                </ul>
                <p>
                  Third-party parts are normal. A font or a stock photo is
                  usually licensed rather than owned. What matters is that the
                  licence covers how you use it, and carries on if you change
                  supplier.
                </p>
                <p>
                  This isn't legal advice. If your website is central to your
                  business, it's worth having a solicitor read the contract
                  before you sign.
                </p>
                <h2>Is the domain in your name?</h2>
                <p>
                  Your domain (yourbusiness.co.uk) is the single most important
                  thing to own outright. It's where your website lives, and
                  usually where your email lives too. Whoever controls the
                  domain controls where both of them point.
                </p>
                <p>Check that:</p>
                <ul>
                  <li>
                    you or your company is the registrant, not the designer or
                    their agency
                  </li>
                  <li>
                    you have your own login to the registrar (the company the
                    domain is registered with), or can get one
                  </li>
                  <li>
                    renewal is set up so it can't lapse quietly, and you know
                    who pays and who gets the reminders
                  </li>
                </ul>
                <p>
                  It's fine for a designer to manage the domain day to day. It
                  just needs to be yours on paper, with a way in that doesn't
                  depend on them.
                </p>
                <h2>Hosting, and what you pay for each month</h2>
                <p>
                  Hosting is the computer your website lives on. Somebody pays
                  for it, keeps it updated and fixes it when something breaks.
                  Ask:
                </p>
                <ul>
                  <li>
                    Is hosting included in a monthly fee, or billed separately?
                  </li>
                  <li>
                    What else does the fee cover: security certificate, backups,
                    updates, monitoring?
                  </li>
                  <li>If the site goes down, how quickly is it fixed?</li>
                  <li>
                    If I stop paying the monthly fee, does the site go offline,
                    and can I move it somewhere else?
                  </li>
                </ul>
                <p>
                  The last question matters most. A monthly plan that looks
                  after your site is a service. A monthly plan that's the only
                  thing keeping your site in existence is a different
                  arrangement, and you should know which one you're signing up
                  to.
                </p>
                <h2>Platform lock-in</h2>
                <p>
                  Some websites can only live on the platform they were built
                  on. Hosted website builders are quick and inexpensive to start
                  with, but you usually can't take the design with you. You can
                  export some content, such as blog posts or product lists, and
                  then rebuild elsewhere.
                </p>
                <p>
                  Online shop platforms work in a similar way: the shop runs on
                  the platform, while your products, customers and orders can be
                  exported. That applies to shops we build too. They run on
                  Shopify, which looks after hosting and security, and you pay
                  Shopify's own monthly plan directly, with the shop set up in
                  your name.
                </p>
                <p>
                  None of this is a reason to avoid a platform. It's a reason to
                  know, before you start, what you'd be able to take with you.
                  Ask:
                </p>
                <ul>
                  <li>What is the site built on?</li>
                  <li>
                    If I leave, what can I take (code, content, images), and in
                    what form?
                  </li>
                  <li>Will it run anywhere else, or only here?</li>
                </ul>
                <h2>Access now, and a way out later</h2>
                <p>
                  You should be able to get at your own words, photos and data
                  whenever you like, not only when the relationship ends. Make
                  sure you have:
                </p>
                <ul>
                  <li>copies of all your original photos and logo files</li>
                  <li>
                    a way to change your own text, or a clear process for asking
                  </li>
                  <li>
                    your analytics and Google Search Console set up under your
                    own Google account, with the designer added as a user
                  </li>
                  <li>your Google Business Profile owned by you</li>
                </ul>
                <p>
                  Then ask the designer to walk you through leaving, before
                  you've even started:
                </p>
                <ul>
                  <li>
                    How would I move the domain? For .uk domains this is a tag
                    change; for most others it's an authorisation code.
                  </li>
                  <li>
                    Would I get the code files, and instructions to set them up
                    somewhere else?
                  </li>
                  <li>Is there an exit fee, and how much notice do I give?</li>
                </ul>
                <p>
                  A good answer is specific and in writing. "We'll sort it out
                  if it comes to that" is worth pressing on.
                </p>
                <h2>Where we come in</h2>
                <p>
                  {
                    "With us, ownership of the agreed original work passes to you once the final payment is made. Third-party fonts, software and stock photos keep their own licences, and anything you owned before the project, from your logo to your accounts, stays yours and is never held back. Hosting, the security certificate, backups, updates and monitoring are included on every monthly plan. Or, if you'd rather look after it yourself, choose a handover before the build starts and you get the code files, a written setup guide, and the accounts, training and support set out in your scope. You can compare the options on our "
                  }
                  <a href="/pricing">pricing page</a>.
                </p>
              </article>
            </div>
            <nav
              aria-label="More posts"
              className="mt-[60px] grid max-w-[600px] gap-1 lg:mt-[100px]"
            >
              <a
                href="/blog/why-not-on-google-maps"
                className="blog-card group relative flex aspect-[600/182] flex-col justify-center overflow-hidden rounded-[14px] bg-[#0a0a0a] px-6 text-ink-1000 lg:px-10 "
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20"
                />
                <span className="relative text-[0.75rem] font-medium tracking-[-0.04em] text-ink-1000/80">
                  Previous
                </span>
                <span className="relative mt-2 max-w-[24ch] text-[1.125rem] font-medium leading-[1.2] tracking-[-0.04em] text-pretty lg:text-[1.375rem]">
                  Why doesn't my business show on Google Maps? Check this before
                  blaming your website
                </span>
              </a>
              <a
                href="/blog/five-jobs-to-automate"
                className="blog-card group relative flex aspect-[600/182] flex-col justify-center overflow-hidden rounded-[14px] bg-[#0a0a0a] px-6 text-ink-1000 lg:px-10 items-end text-right"
              >
                <Image
                  src="/images/blog/five-jobs-to-automate/strip.2026-10-28.webp"
                  alt=""
                  fill={true}
                  sizes="(min-width: 1024px) 600px, 100vw"
                  quality={90}
                  className="blog-photo object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/55 to-black/20"
                />
                <span className="relative text-[0.75rem] font-medium tracking-[-0.04em] text-ink-1000/80">
                  Next
                </span>
                <span className="relative mt-2 max-w-[24ch] text-[1.125rem] font-medium leading-[1.2] tracking-[-0.04em] text-pretty lg:text-[1.375rem]">
                  Five jobs you can hand to automation this month
                </span>
              </a>
            </nav>
            <div className="mt-[50px] max-w-[600px] lg:mt-[60px]">
              <a className="zg-pill" href="/#contact">
                Discuss a project
              </a>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
