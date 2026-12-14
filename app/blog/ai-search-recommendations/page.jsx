import { Footer } from "@/sections/Footer";
import { HeaderBar } from "@/components/HeaderBar";
import Image from "next/image";
import dataAgency from "@/content/Agency.json";
import dataNavigation from "@/content/Navigation.json";
export const metadata = {
  title: "How ChatGPT and Google AI choose businesses to recommend",
  description:
    "Nobody outside these companies knows exactly how AI answers pick businesses. Here's what is known, and how to be easy to understand and quote.",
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
                src="/images/blog/ai-search-recommendations/post.2026-10-28.webp"
                alt="A laptop on a walnut desk at night under a brass lamp, showing an AI answer recommending three local accountants."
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
                How ChatGPT and Google's AI answers decide which businesses to
                recommend
              </h1>
              <p className="mt-5 max-w-[46ch] text-[1rem] font-medium leading-[1.3] tracking-[-0.04em] text-ink-0/60 lg:mt-[30px] lg:text-[1.125rem]">
                Nobody outside these companies knows exactly how AI answers pick
                businesses. Here's what is known, and how to be easy to
                understand and quote.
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
                  Nobody outside OpenAI and Google knows exactly how ChatGPT or
                  Google's AI Overviews decide which businesses to name. What is
                  known is that they build answers from sources they can read
                  and trust, so a business with clear, consistent,
                  well-described information across the web gives them more to
                  work with. You can't control what they say, but you can make
                  your business easy to understand and easy to quote.
                </p>
                <h2>Where the answers come from</h2>
                <p>
                  Ask one of these tools for "a dog groomer in Lincoln" and it
                  has two broad ways to answer. Some of what it says comes from
                  what the underlying model learned during training.
                  Increasingly, these tools also run a live web search and
                  summarise the pages they find, often with links to their
                  sources. Google's AI Overviews sit on top of Google Search, so
                  they draw on pages Google has already found and indexed.
                </p>
                <p>
                  Either way, the tool can only work with what it can find and
                  read. If your services, location and prices are vague,
                  scattered or contradictory, there's less for it to go on, and
                  a business with clearer details may be named instead.
                </p>
                <p>
                  How these systems weigh one source against another isn't
                  public, and it changes. Anyone promising you a place in AI
                  answers is guessing.
                </p>
                <h2>Make your business easy to understand</h2>
                <p>
                  Start with your own website, because it's the source you
                  control.
                </p>
                <ul>
                  <li>
                    <strong>One clear page per service.</strong>
                    {
                      " A page called \"Boiler servicing\" that says what's included, who it's for, the area you cover and a starting price is easier to understand than one page listing everything you do."
                    }
                  </li>
                  <li>
                    <strong>Say where you work.</strong>
                    {
                      " Name the towns and areas you serve in plain text. If customers come to you, put the full address on the site."
                    }
                  </li>
                  <li>
                    <strong>Keep key facts in the page text.</strong>
                    {
                      " Information locked inside images, PDFs or pop-ups is harder for any tool to read. Check, too, that your site isn't blocking search engines from crawling it."
                    }
                  </li>
                  <li>
                    <strong>Add structured data.</strong>
                    {
                      " This is a small block of code, invisible to visitors, that labels facts in a format machines can read reliably: your business name, address, phone number, opening hours and services. It follows a shared vocabulary, schema.org, that the major search engines support. It doesn't guarantee anything, but it removes guesswork."
                    }
                  </li>
                </ul>
                <h2>Keep your details the same everywhere</h2>
                <p>
                  AI tools don't only read your website. They may also come
                  across your Google Business Profile, directory listings,
                  social media pages, local news and other sites that mention
                  you.
                </p>
                <p>
                  When those sources agree, with the same name, address, phone
                  number, hours and description of what you do, they back each
                  other up. When they disagree, it's harder for anyone, person
                  or machine, to tell which version is right.
                </p>
                <p>
                  A useful afternoon's job: search for your business name, list
                  every place it appears, and correct anything out of date. Old
                  phone numbers, a previous address and opening hours from
                  before you changed them are common culprits.
                </p>
                <h2>Reviews and content worth quoting</h2>
                <p>
                  Reviews are part of the public record about your business, and
                  they're among the sources these tools can read. Specific
                  reviews carry more information than vague ones. "Fixed our
                  boiler the same day in York" tells a reader, and a machine,
                  what you do and where. "Great service" doesn't. You can't
                  write reviews for customers, but you can ask every one of
                  them, and reply to reviews in a way that adds useful detail.
                </p>
                <p>
                  Then write your own pages so they can be lifted straight into
                  an answer:
                </p>
                <ul>
                  <li>
                    <strong>Answer first.</strong>
                    {
                      " Put the direct answer to a question in the first sentence or two, then explain."
                    }
                  </li>
                  <li>
                    <strong>Use the questions people actually ask.</strong>
                    {
                      ' Your phone calls and emails are the best source. "Do you work weekends?" "How long does a full service take?" Write them down and answer them on the page.'
                    }
                  </li>
                  <li>
                    <strong>Be specific.</strong>
                    {
                      " Prices or price ranges, timescales, areas covered, what's included. A specific statement is easier to quote than a general claim about quality."
                    }
                  </li>
                </ul>
                <h2>How to check where you stand</h2>
                <p>
                  Ask the tools yourself. Type the questions a customer would:
                  what you do and where you are, phrased a few different ways.
                  Note which businesses are named and which sources are linked.
                </p>
                <p>
                  Treat the results as a snapshot, not a score. Answers can vary
                  with the wording, the location, the day and the person asking.
                  Check every month or two and look for patterns rather than
                  single answers. If the same competitor keeps appearing, look
                  at what their site and listings do that yours don't.
                </p>
                <p>
                  Nobody can honestly promise that you'll be recommended. What
                  you can do is remove every reason for a tool to misunderstand
                  you.
                </p>
                <h2>Where we come in</h2>
                <p>
                  {
                    "Our GEO work covers the groundwork in this post: clean site structure, structured data and content written to be quoted. Our Growth and Scale plans carry on with SEO, GEO and AEO every month. See how it fits with the rest of our "
                  }
                  <a href="/services/seo">search work</a>.
                </p>
              </article>
            </div>
            <nav
              aria-label="More posts"
              className="mt-[60px] grid max-w-[600px] gap-1 lg:mt-[100px]"
            >
              <a
                href="/blog/ai-voice-receptionist"
                className="blog-card group relative flex aspect-[600/182] flex-col justify-center overflow-hidden rounded-[14px] bg-[#0a0a0a] px-6 text-ink-1000 lg:px-10 "
              >
                <Image
                  src="/images/blog/ai-voice-receptionist/strip.2026-10-28.webp"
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
                  How an AI voice receptionist handles your missed and
                  out-of-hours calls
                </span>
              </a>
              <a
                href="/blog/missed-calls"
                className="blog-card group relative flex aspect-[600/182] flex-col justify-center overflow-hidden rounded-[14px] bg-[#0a0a0a] px-6 text-ink-1000 lg:px-10 items-end text-right"
              >
                <Image
                  src="/images/blog/missed-calls/strip.2026-10-28.webp"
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
                  What a missed call really costs a small business, and what to
                  do about it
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
