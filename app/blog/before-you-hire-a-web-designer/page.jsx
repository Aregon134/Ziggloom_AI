import { Footer } from "@/sections/Footer";
import { HeaderBar } from "@/components/HeaderBar";
import Image from "next/image";
import dataAgency from "@/content/Agency.json";
import dataNavigation from "@/content/Navigation.json";
export const metadata = {
  title: "What to have ready before you hire a web designer",
  description:
    "Your goals, words, photos, logo, favourite sites, colours and fonts, who decides, budget and timeline. What to gather before you hire a web designer.",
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
                src="/images/blog/before-you-hire-a-web-designer/post.2026-10-28.webp"
                alt="A tablet on a joiner's bench showing what to have ready before you brief a designer."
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
                What to have ready before you hire a web designer
              </h1>
              <p className="mt-5 max-w-[46ch] text-[1rem] font-medium leading-[1.3] tracking-[-0.04em] text-ink-0/60 lg:mt-[30px] lg:text-[1.125rem]">
                Your goals, words, photos, logo, favourite sites, colours and
                fonts, who decides, budget and timeline. What to gather before
                you hire a web designer.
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
                  Before you hire a web designer, have these ready: a clear goal
                  for the site, your text, your photos and logo, a few websites
                  you like, your colours and fonts, the name of the person
                  who'll make decisions, a budget and a realistic timeline. None
                  of it needs to be polished. A website can only move as fast as
                  its content arrives, so the more you gather now, the more
                  smoothly the project runs.
                </p>
                <h2>A goal you can say in one sentence</h2>
                <p>
                  Start with what the site is for. Bringing in quote requests,
                  taking bookings, selling products online, or reassuring people
                  who've already heard of you and want to check you're real?
                  Pick the one that matters most. It decides what goes on the
                  homepage, what the main button says and how you'll judge
                  whether the site is working.
                </p>
                <p>It also helps to jot down:</p>
                <ul>
                  <li>
                    who your best customers are, and what they ask before they
                    buy
                  </li>
                  <li>
                    the three or four services or products you most want to sell
                  </li>
                  <li>
                    a few competitors, and what you'd like to do differently
                    from them
                  </li>
                  <li>
                    anything about your current website that annoys you or your
                    customers
                  </li>
                </ul>
                <h2>Your words</h2>
                <p>
                  Your text matters more than almost anything else in the build,
                  and nobody knows your business as well as you do. Start with:
                </p>
                <ul>
                  <li>what you do, who for and where</li>
                  <li>
                    each service or product, with what's included and, if you're
                    happy to share them, prices
                  </li>
                  <li>
                    the questions customers ask most often, with your answers
                  </li>
                  <li>a short piece about you or your team</li>
                  <li>
                    contact details, opening hours and the areas you cover
                  </li>
                </ul>
                <p>
                  Rough notes are fine. A designer or copywriter can tighten
                  them up, but they can't invent what only you know.
                </p>
                <p>
                  If you have genuine reviews from customers, gather those too,
                  with permission to use their names. Reviews that mention a
                  result (the job finished on time, the problem solved) carry
                  more weight than general praise.
                </p>
                <h2>Photos and your logo</h2>
                <p>
                  Gather real photos of your work, your premises, your products
                  and your people. Send the original files at full size, not
                  screenshots or images saved from social media, which are
                  usually compressed and too small for a large screen. If you
                  don't have enough good photos, say so early. It's much easier
                  to plan a shoot at the start than halfway through.
                </p>
                <p>
                  For your logo, the best file is a vector (SVG, EPS, AI or
                  PDF), because it stays sharp at any size. A PNG with a
                  transparent background is the next best thing. If all you can
                  find is a small JPEG from your email signature, tell your
                  designer. It may need redrawing, and it's better to know that
                  on day one.
                </p>
                <h2>Sites you like, and your colours and fonts</h2>
                <p>
                  Find three to five websites you like, from any industry, with
                  a line on what you like about each: the photos, the layout,
                  how easy it is to find a price. A site you dislike, and why,
                  is just as useful. "I like this" gives your designer a
                  direction. "I like this because the prices are right there"
                  gives them something to work with.
                </p>
                <p>
                  If you have brand guidelines, send them. If not, send your
                  brand colours (the exact codes if you have them, such as a hex
                  code like #1F3A5F) and the names of any fonts used on your
                  signs, vans or printed material. If none of that exists yet,
                  that's fine. Say so, and it can be planned in rather than
                  discovered halfway through.
                </p>
                <h2>Who decides, what you'll spend and when you need it</h2>
                <p>
                  <strong>Who decides.</strong>
                  {
                    " Name one person who gives feedback and signs things off. Projects stall when feedback arrives from several people who disagree, or when the person with the final say only sees the site at the end. If others need a say, collect their comments and send one set of notes."
                  }
                </p>
                <p>
                  <strong>Budget.</strong>
                  {
                    " Have a figure in mind, even a range. It isn't there to be squeezed. It tells the designer what's realistic: how many pages, whether you need a shop or online booking, whether you'll be able to edit the site yourself. Think about running costs too: hosting, the domain and any monthly support. Ask for the price to be fixed and agreed in writing before work starts, and check whether VAT is added on top."
                  }
                </p>
                <p>
                  <strong>Timeline.</strong>
                  {
                    " If there's a date that matters, such as a launch, a busy season or an event, say so at the start. Then work backwards from it. Even a short build is only short if your content is ready and your feedback comes back promptly."
                  }
                </p>
                <p>
                  <strong>Logins.</strong>
                  {
                    " Finally, find the logins for your domain, your current website and hosting, your Google Business Profile and any analytics. Hunting for a forgotten password on launch day is avoidable."
                  }
                </p>
                <h2>Where we come in</h2>
                <p>
                  {
                    "From you, we need your text, photos and logo, plus sites you like and your colours and fonts. Once everything is in and your feedback comes back within 3 working days, an Essential site is live in 5 working days from the start date and a Signature site in 10, at a fixed price agreed in writing. Taxes confirmed in your proposal. See "
                  }
                  <a href="/how-we-work">how we work</a>
                  {" for the full process."}
                </p>
              </article>
            </div>
            <nav
              aria-label="More posts"
              className="mt-[60px] grid max-w-[600px] gap-1 lg:mt-[100px]"
            >
              <a
                href="/blog/what-makes-a-website-premium"
                className="blog-card group relative flex aspect-[600/182] flex-col justify-center overflow-hidden rounded-[14px] bg-[#0a0a0a] px-6 text-ink-1000 lg:px-10 "
              >
                <Image
                  src="/images/blog/what-makes-a-website-premium/strip.2026-10-28.webp"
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
                  What makes a website feel premium, and the small things that
                  quietly cheapen it
                </span>
              </a>
              <a
                href="/blog/why-your-website-is-slow"
                className="blog-card group relative flex aspect-[600/182] flex-col justify-center overflow-hidden rounded-[14px] bg-[#0a0a0a] px-6 text-ink-1000 lg:px-10 items-end text-right"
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
                  className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/55 to-black/20"
                />
                <span className="relative text-[0.75rem] font-medium tracking-[-0.04em] text-ink-1000/80">
                  Next
                </span>
                <span className="relative mt-2 max-w-[24ch] text-[1.125rem] font-medium leading-[1.2] tracking-[-0.04em] text-pretty lg:text-[1.375rem]">
                  Why your website is slow, and why Google cares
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
