import { Footer } from "@/sections/Footer";
import { HeaderBar } from "@/components/HeaderBar";
import Image from "next/image";
import dataAgency from "@/content/Agency.json";
import dataNavigation from "@/content/Navigation.json";
export const metadata = {
  title: "What a missed call costs a small business, and the fix",
  description:
    "Put a figure on missed calls with a sum you can redo yourself, then see the practical fixes, from a quick text-back to an AI receptionist.",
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
                src="/images/blog/missed-calls/post.2026-10-28-2.webp"
                alt="A phone on a steel workbench in a garage, its lock screen showing four missed calls."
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
                What a missed call really costs a small business, and what to do
                about it
              </h1>
              <p className="mt-5 max-w-[46ch] text-[1rem] font-medium leading-[1.3] tracking-[-0.04em] text-ink-0/60 lg:mt-[30px] lg:text-[1.125rem]">
                Put a figure on missed calls with a sum you can redo yourself,
                then see the practical fixes, from a quick text-back to an AI
                receptionist.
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
                  A missed call costs you the job that caller wanted to give
                  you, plus any repeat business that would have followed.
                  Someone who can't get through can ring the next business on
                  the list in seconds, so the real cost is rarely the call
                  itself. You can work out your own figure from your call log in
                  a few minutes, and the fixes range from a faster call-back to
                  an assistant that answers when you can't.
                </p>
                <h2>Why a missed call is rarely just a missed call</h2>
                <p>
                  People phone when they want something sorted. They have a
                  leak, a free afternoon, an event coming up or a question that
                  decides whether they book. If nobody answers, they have three
                  choices: leave a voicemail, try again later, or try someone
                  else. Only the first two keep them with you.
                </p>
                <p>
                  Voicemail helps less than it seems. Some callers won't leave a
                  message at all, and the ones who do are waiting for you to
                  ring back while they carry on looking. By the time you finish
                  the job in front of you and return the call, they may already
                  have booked elsewhere. Nobody tells you that happened. The
                  call just sits in your log as one more number you meant to
                  ring.
                </p>
                <h2>Work out your own number</h2>
                <p>
                  You don't need anyone else's statistics for this. Your phone
                  already has the data.
                </p>
                <ol>
                  <li>
                    Look at your missed calls for the last two weeks. Most
                    mobiles and business phone systems keep a list.
                  </li>
                  <li>
                    Count the ones from numbers that never left a message and
                    never called again.
                  </li>
                  <li>
                    Estimate how many of those would have turned into work. Be
                    honest, not hopeful.
                  </li>
                  <li>Multiply by what a typical job is worth to you.</li>
                </ol>
                <p>
                  Here is a worked example, not data. Say you miss three calls a
                  week, and one in three would have booked a £60 job. That's one
                  lost job a week, or £60. Over 52 weeks, it comes to £3,120. If
                  a typical customer comes back twice more in a year, each lost
                  caller was really worth £180, and the yearly figure becomes
                  £9,360.
                </p>
                <p>
                  Your numbers will be different, so plug in your own. The point
                  is that a handful of unanswered calls a week can add up to a
                  real sum, and it's worth knowing yours before you decide what
                  to do.
                </p>
                <h2>The costs that don't show up on the call log</h2>
                <p>
                  Some of the cost isn't lost work at all. It's the time and
                  attention spent chasing.
                </p>
                <ul>
                  <li>
                    <strong>Phone tag.</strong>
                    {
                      " You call back and they're busy. They call again and you're on a job. Each round eats a few minutes and a little goodwill."
                    }
                  </li>
                  <li>
                    <strong>Interrupted work.</strong>
                    {
                      " Answering every call means stopping what you're doing, often with a customer in front of you. Not answering means losing some calls. Neither is free."
                    }
                  </li>
                  <li>
                    <strong>The evening catch-up.</strong>
                    {
                      " Returning calls after hours turns a working day into a longer one."
                    }
                  </li>
                  <li>
                    <strong>First impressions.</strong>
                    {
                      " A caller who gets no answer, or a full voicemail box, forms a view of how organised you are before you've said a word."
                    }
                  </li>
                </ul>
                <p>
                  None of this is a reason to panic. It's a reason to decide, on
                  purpose, what happens when you can't pick up.
                </p>
                <h2>What to do about it</h2>
                <p>Start with the cheapest fixes and work up.</p>
                <p>
                  <strong>Check the basics.</strong>
                  {
                    " Make sure your opening hours are right on your website and your Google Business Profile, so people ring when you're actually there. Record a voicemail greeting that says when you'll call back, and don't let the mailbox fill up."
                  }
                </p>
                <p>
                  <strong>Call back faster.</strong>
                  {
                    " A call returned within minutes lands very differently from one returned the next morning. If you can, block out two or three short slots a day just for returning calls."
                  }
                </p>
                <p>
                  <strong>Send a missed-call text-back.</strong>
                  {
                    " This is an automatic text the moment a call goes unanswered: who you are, that you'll ring back shortly, and a link to book or send details. It keeps the caller talking to you instead of searching for someone else. A reply to someone who has just called you, sticking to what they asked about, is generally treated as a service message. Promotional texts are different: under PECR they need the person's consent, or the \"soft opt-in\" for existing customers. This isn't legal advice, and the ICO's guidance is the place to check."
                  }
                </p>
                <p>
                  <strong>Let something answer for you.</strong>
                  {
                    " An AI voice receptionist picks up the calls you miss and the ones that come in after hours. It answers common questions about your services, prices, hours and location, takes the caller's details and passes the enquiry straight to you. If you use a booking system or calendar, it can book them in."
                  }
                </p>
                <p>
                  Whichever you choose, compare its cost with your own figure
                  from earlier. As a worked example, if a fix costs £349 a month
                  and a typical job is worth £60, it needs to win you about six
                  jobs a month to pay for itself. Run the sum with your own
                  numbers before you spend anything.
                </p>
                <h2>Where we come in</h2>
                <p>
                  {
                    "We set up speed-to-lead replies, which text or call people back the moment they get in touch, and AI voice receptionists tailored to the services, prices and questions each business deals with. If you'd like to talk through your own missed-call numbers, "
                  }
                  <a href="/book">book a 15-minute call</a>
                  {" and we'll go through them with you."}
                </p>
              </article>
            </div>
            <nav
              aria-label="More posts"
              className="mt-[60px] grid max-w-[600px] gap-1 lg:mt-[100px]"
            >
              <a
                href="/blog/ai-search-recommendations"
                className="blog-card group relative flex aspect-[600/182] flex-col justify-center overflow-hidden rounded-[14px] bg-[#0a0a0a] px-6 text-ink-1000 lg:px-10 "
              >
                <Image
                  src="/images/blog/ai-search-recommendations/strip.2026-10-28.webp"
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
                  How ChatGPT and Google's AI answers decide which businesses to
                  recommend
                </span>
              </a>
              <a
                href="/blog/what-makes-a-website-premium"
                className="blog-card group relative flex aspect-[600/182] flex-col justify-center overflow-hidden rounded-[14px] bg-[#0a0a0a] px-6 text-ink-1000 lg:px-10 items-end text-right"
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
                  className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/55 to-black/20"
                />
                <span className="relative text-[0.75rem] font-medium tracking-[-0.04em] text-ink-1000/80">
                  Next
                </span>
                <span className="relative mt-2 max-w-[24ch] text-[1.125rem] font-medium leading-[1.2] tracking-[-0.04em] text-pretty lg:text-[1.375rem]">
                  What makes a website feel premium, and the small things that
                  quietly cheapen it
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
