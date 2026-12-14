import { Footer } from "@/sections/Footer";
import { HeaderBar } from "@/components/HeaderBar";
import Image from "next/image";
import dataAgency from "@/content/Agency.json";
import dataNavigation from "@/content/Navigation.json";
export const metadata = {
  title: "Do I need a new website or just a redesign? How to tell which",
  description:
    "Some websites need a refresh and some need rebuilding. The signs for each, what each involves, and the simple things to rule out first.",
};
export default function Page() {
  return (
    <>
      <HeaderBar nav={dataNavigation} site={dataAgency} />
      <main id="main" className="v3 flex-1 bg-ink-950 text-ink-0">
        <article className="lg:grid lg:grid-cols-2">
          <div />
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
                <time dateTime="2026-11-15">15 November 2026</time>
              </p>
              <h1 className="mt-5 text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.06em] [text-wrap:balance] lg:text-[3.75rem] lg:leading-[1.1]">
                Do I need a new website or just a redesign? How to tell which
              </h1>
              <p className="mt-5 max-w-[46ch] text-[1rem] font-medium leading-[1.3] tracking-[-0.04em] text-ink-0/60 lg:mt-[30px] lg:text-[1.125rem]">
                Some websites need a refresh and some need rebuilding. The signs
                for each, what each involves, and the simple things to rule out
                first.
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
                  Most of the time you need a refresh, not a new website: better
                  words, faster pages, a tidier mobile layout and a clearer way
                  to get in touch. You need a rebuild when the site itself is
                  the limit — you can't edit it, it can't do what you need, it's
                  built on a weak structure, or you don't own it. Start by
                  ruling out the simple fixes, because they cost the least.
                </p>
                <h2>Rule out the simple things first</h2>
                <p>
                  A site that "isn't working" is often fine and has a small
                  fault nobody has noticed. Before you talk about a redesign,
                  check:
                </p>
                <ul>
                  <li>
                    <strong>The contact form.</strong>
                    {
                      " Fill it in yourself and see whether the message arrives. Check your spam folder too."
                    }
                  </li>
                  <li>
                    <strong>Your phone number and email.</strong>
                    {" Are they right, and are they easy to tap on a phone?"}
                  </li>
                  <li>
                    <strong>Tracking.</strong>
                    {
                      " If you can't see how many people visit or enquire, you're guessing. Google Analytics and Search Console are free."
                    }
                  </li>
                  <li>
                    <strong>Seasonality.</strong>
                    {
                      " Compare this month with the same month last year, not with last month."
                    }
                  </li>
                </ul>
                <p>
                  If one of these is broken, fix that first. It may be all you
                  need.
                </p>
                <h2>Signs a refresh will do</h2>
                <p>
                  A refresh keeps the foundations and improves what sits on top.
                  It's the right call when:
                </p>
                <ul>
                  <li>
                    <strong>The words are out of date.</strong>
                    {
                      " Services you no longer offer, prices that have changed, a team page with people who left."
                    }
                  </li>
                  <li>
                    <strong>The pages are slow.</strong>
                    {
                      ' Heavy images are the usual cause and are often fixable without a rebuild. We wrote about this in "Why your website is slow, and why Google cares".'
                    }
                  </li>
                  <li>
                    <strong>It looks wrong on a phone.</strong>
                    {
                      " Text too small, buttons too close together, a menu that is awkward to use."
                    }
                  </li>
                  <li>
                    <strong>Visitors don't know what to do next.</strong>
                    {
                      " No clear button, a contact page buried three clicks deep, a form with too many fields."
                    }
                  </li>
                  <li>
                    <strong>It can be edited, and you can edit it.</strong>
                    {
                      " If you can change a page yourself or ask someone to, the foundations are doing their job."
                    }
                  </li>
                </ul>
                <p>
                  None of these needs the whole site thrown away. A good refresh
                  is smaller, quicker and cheaper than a rebuild.
                </p>
                <h2>Signs it needs rebuilding</h2>
                <p>
                  Some problems sit in the foundations, and no amount of polish
                  on top will fix them. Look for:
                </p>
                <ul>
                  <li>
                    <strong>Platform limits.</strong>
                    {
                      " You want online booking, a shop, a members area or a proper CRM connection and the platform can't do it, or only through a pile of add-ons."
                    }
                  </li>
                  <li>
                    <strong>You can't edit it.</strong>
                    {
                      " Every small change needs a developer, or the last person who understood it has gone."
                    }
                  </li>
                  <li>
                    <strong>Poor structure.</strong>
                    {
                      " One long page doing the job of ten, or fifty pages that all say the same thing. Search engines and AI answers struggle to tell what each page is for."
                    }
                  </li>
                  <li>
                    <strong>Stacked-up patches.</strong>
                    {
                      " Plugins, add-ons and workarounds layered over years, so that changing one thing breaks another."
                    }
                  </li>
                  <li>
                    <strong>You don't own it.</strong>
                    {
                      ' If the domain, code or content belongs to someone else, you can\'t move or change it freely. Our post "Do you actually own your website?" covers the questions to ask.'
                    }
                  </li>
                </ul>
                <p>
                  One of these is a reason to look hard at a rebuild. Several
                  together usually settles it.
                </p>
                <h2>What each one involves</h2>
                <p>
                  {"A "}
                  <strong>refresh</strong>
                  {
                    " is a list of specific jobs: rewrite the key pages, compress the images, fix the mobile layout, simplify the contact route, tidy the navigation. You keep your address and your structure, and you can do it in stages."
                  }
                </p>
                <p>
                  {"A "}
                  <strong>rebuild</strong>
                  {
                    " starts again underneath. You decide what the site needs to do, plan the pages, write or gather the content, then build and test. Web addresses that have earned a place on Google need redirects, so you don't lose what you've built. It takes longer and costs more, and it's worth it only when the foundations are the real problem."
                  }
                </p>
                <p>
                  Here is a worked example, not data. A salon's site is slow and
                  its prices are out of date, but it's easy to edit and the
                  structure is sound. That's a refresh. A trades business whose
                  site can't take bookings, can't be edited by anyone in the
                  business and sits in an account they don't control is looking
                  at a rebuild.
                </p>
                <h2>Is it the website at all?</h2>
                <p>
                  Sometimes neither. If the site is sound and still gets few
                  enquiries, the cause may be traffic (not enough of the right
                  people finding it) or follow-up (enquiries arriving and not
                  being answered quickly). A new design won't fix either. Check
                  where visitors come from and how fast you reply before you
                  spend anything.
                </p>
                <p>
                  If paid ads are part of your plan, we manage Meta ads
                  (Facebook and Instagram) as a separate, quoted service, and
                  you pay the ad spend directly to Meta.
                </p>
                <h2>Where we come in</h2>
                <p>
                  {"If you think it's the website, "}
                  <a href="/services/web-design">have a look at how we build</a>
                  {" or "}
                  <a href="/book">book a 15-minute call</a>
                  {
                    " and we'll tell you honestly whether a refresh or a rebuild fits. If your site is fine and you don't need us, we'll say so."
                  }
                </p>
              </article>
            </div>
            <nav
              aria-label="More posts"
              className="mt-[60px] grid max-w-[600px] gap-1 lg:mt-[100px]"
            >
              <a
                href="/blog/why-your-website-is-slow"
                className="blog-card group relative flex aspect-[600/182] flex-col justify-center overflow-hidden rounded-[14px] bg-[#0a0a0a] px-6 text-ink-1000 lg:px-10 "
              >
                <Image
                  src="/images/blog/why-your-website-is-slow/strip.2026-10-28.webp"
                  alt=""
                  fill={true}
                  sizes="(min-width: 1024px) 600px, 100vw"
                  quality={90}
                  className="blog-photo object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20"
                />
                <span className="relative text-[0.75rem] font-medium tracking-[-0.04em] text-ink-1000/80">
                  Previous
                </span>
                <span className="relative mt-2 max-w-[24ch] text-[1.125rem] font-medium leading-[1.2] tracking-[-0.04em] text-pretty lg:text-[1.375rem]">
                  Why your website is slow, and why Google cares
                </span>
              </a>
              <a
                href="/blog/why-not-on-google-maps"
                className="blog-card group relative flex aspect-[600/182] flex-col justify-center overflow-hidden rounded-[14px] bg-[#0a0a0a] px-6 text-ink-1000 lg:px-10 items-end text-right"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/55 to-black/20"
                />
                <span className="relative text-[0.75rem] font-medium tracking-[-0.04em] text-ink-1000/80">
                  Next
                </span>
                <span className="relative mt-2 max-w-[24ch] text-[1.125rem] font-medium leading-[1.2] tracking-[-0.04em] text-pretty lg:text-[1.375rem]">
                  Why doesn't my business show on Google Maps? Check this before
                  blaming your website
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
