import { Footer } from "@/sections/Footer";
import { HeaderBar } from "@/components/HeaderBar";
import Image from "next/image";
import dataAgency from "@/content/Agency.json";
import dataNavigation from "@/content/Navigation.json";
export const metadata = {
  title: "Why your website is slow, and why Google cares",
  description:
    "Core Web Vitals in plain English, the usual reasons small-business websites are slow, and how to test yours for free with PageSpeed Insights.",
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
                src="/images/blog/why-your-website-is-slow/post.2026-10-28-2.webp"
                alt="A phone held on a wet city street at night, showing a website still loading."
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
                Why your website is slow, and why Google cares
              </h1>
              <p className="mt-5 max-w-[46ch] text-[1rem] font-medium leading-[1.3] tracking-[-0.04em] text-ink-0/60 lg:mt-[30px] lg:text-[1.125rem]">
                Core Web Vitals in plain English, the usual reasons
                small-business websites are slow, and how to test yours for free
                with PageSpeed Insights.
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
                  A website is usually slow for a handful of ordinary reasons:
                  images far bigger than they need to be, too many scripts and
                  plugins, a heavy page builder, or slow hosting. Google cares
                  because it wants to send people to pages that are good to use,
                  and it measures that with three Core Web Vitals: how quickly
                  the main content loads, how quickly the page responds when you
                  tap something, and whether the layout stays still. You can
                  check your own site in a few minutes with PageSpeed Insights,
                  Google's free testing tool.
                </p>
                <h2>What Google measures</h2>
                <p>
                  Core Web Vitals are three measurements of how a page feels to
                  real visitors.
                </p>
                <ul>
                  <li>
                    <strong>Loading: Largest Contentful Paint (LCP).</strong>
                    {
                      " How long until the biggest thing in view (usually the main image or headline) has appeared. Google counts 2.5 seconds or less as good."
                    }
                  </li>
                  <li>
                    <strong>
                      Responsiveness: Interaction to Next Paint (INP).
                    </strong>
                    {
                      " When someone taps a button, opens a menu or types into a form, how long before the page visibly reacts. Good is 200 milliseconds or less. INP replaced an older measure, First Input Delay, in March 2024."
                    }
                  </li>
                  <li>
                    <strong>
                      Visual stability: Cumulative Layout Shift (CLS).
                    </strong>
                    {
                      " How much things jump around as the page loads. It's a score rather than a time, and good is 0.1 or less."
                    }
                  </li>
                </ul>
                <p>
                  To pass, at least three out of four visits need to hit the
                  "good" mark on each one. So visitors on older phones and
                  patchy mobile signal count, not just you on the office wifi.
                </p>
                <h2>Why Google cares</h2>
                <p>
                  Google has said that Core Web Vitals are used by its ranking
                  systems, as part of what it calls page experience. It has also
                  been clear that they aren't the whole story. A fast page with
                  thin content won't beat a slower page that answers the
                  question better. Think of speed as something that can hold a
                  good page back, rather than something that lifts a weak one.
                </p>
                <p>
                  The bigger reason to care is the people on the page. A slow,
                  sluggish or jumpy page tests their patience before they've
                  read a word. None of that shows in a ranking report, but all
                  of it gets between a visitor and your phone number.
                </p>
                <h2>The usual culprits</h2>
                <p>
                  <strong>Huge images.</strong>
                  {
                    " Photos go straight from a phone or camera onto the page at full size, then get shown at a fraction of that width."
                  }
                </p>
                <p>
                  Here's a worked example you can redo with your own numbers.
                  Say your homepage has eight photos and each file is 4 MB.
                  That's 32 MB for a visitor to download, quite possibly on
                  mobile data, before the page settles. Resize each photo to the
                  largest width it's actually shown at, save it in a modern
                  format such as WebP or AVIF, and each file can often come down
                  to a few hundred kilobytes. PageSpeed Insights lists your
                  heaviest images, so you can do the sum for your own page.
                </p>
                <p>
                  <strong>Too many scripts.</strong>
                  {
                    " Every chat widget, tracking pixel, booking embed, review badge, social feed and cookie tool adds code the browser has to download and run. Each is small; together they make a page slow to respond, which is exactly what INP picks up."
                  }
                </p>
                <p>
                  <strong>Plugins and page builders.</strong>
                  {
                    " On platforms like WordPress, each plugin can add its own files to every page, whether that page uses it or not. Drag-and-drop page builders are convenient, but they tend to produce far more code than the design needs. That can be a fair trade for ease of editing. It's still a trade."
                  }
                </p>
                <p>
                  <strong>Slow hosting.</strong>
                  {
                    " If the server takes a long time to start sending the page, everything after it is late too. Budget shared hosting puts your site on a machine alongside many others, and when they're busy, so is yours. In PageSpeed Insights this shows up as a slow Time to First Byte (TTFB) or a warning about server response time."
                  }
                </p>
                <p>
                  <strong>Things that load late.</strong>
                  {
                    " Images without set dimensions, adverts and banners that arrive after the page, and web fonts swapping in all push content around. That's what CLS measures, and the fix is usually to reserve space before things arrive."
                  }
                </p>
                <h2>How to check your own site</h2>
                <ol>
                  <li>
                    Go to pagespeed.web.dev and paste in your homepage address.
                  </li>
                  <li>
                    Look at the mobile results first. It's the tougher test.
                  </li>
                  <li>
                    The top section shows field data: how real Chrome users
                    experienced your page over the previous 28 days, with a pass
                    or fail for Core Web Vitals. If your site doesn't get many
                    visits, it may say there isn't enough data. That's normal
                    for a small business.
                  </li>
                  <li>
                    The section below is a lab test run by Lighthouse, Google's
                    own test of speed and quality. It gives a performance score
                    out of 100 and a list of suggestions, each with an estimate
                    of what it would save.
                  </li>
                  <li>
                    Run it two or three times; lab scores move a little between
                    runs.
                  </li>
                  <li>
                    Test your busiest pages as well, not only the homepage.
                  </li>
                </ol>
                <p>
                  If you use Google Search Console, its Core Web Vitals report
                  groups your pages into good, needs improvement and poor, using
                  the same real-visitor data.
                </p>
                <h2>What to fix first</h2>
                <p>
                  Start with images, because it's usually the simplest fix and
                  you can often do it yourself. Then go through every
                  third-party script and plugin and ask whether it still earns
                  its place.
                </p>
                <p>
                  If the server itself is slow, tidying the page will only get
                  you so far; that's a conversation with your host. And if the
                  site sits on a heavy theme or page builder, there may be a
                  limit to how fast it can go without a rebuild.
                </p>
                <p>
                  Retest after every change, so you know which fix made the
                  difference.
                </p>
                <h2>Where we come in</h2>
                <p>
                  {
                    "We build sites in our own code, not on WordPress or a page builder, and every site is tested on Google's own speed test before launch. If yours is slow and you'd like a second opinion, "
                  }
                  <a href="/book">book a 15-minute call</a>.
                </p>
              </article>
            </div>
            <nav
              aria-label="More posts"
              className="mt-[60px] grid max-w-[600px] gap-1 lg:mt-[100px]"
            >
              <a
                href="/blog/before-you-hire-a-web-designer"
                className="blog-card group relative flex aspect-[600/182] flex-col justify-center overflow-hidden rounded-[14px] bg-[#0a0a0a] px-6 text-ink-1000 lg:px-10 "
              >
                <Image
                  src="/images/blog/before-you-hire-a-web-designer/strip.2026-10-28.webp"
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
                  What to have ready before you hire a web designer
                </span>
              </a>
              <a
                href="/blog/new-website-or-redesign"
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
                  Do I need a new website or just a redesign? How to tell which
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
