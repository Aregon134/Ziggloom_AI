import { Footer } from "@/sections/Footer";
import { HeaderBar } from "@/components/HeaderBar";
import Image from "next/image";
import dataAgency from "@/content/Agency.json";
import dataNavigation from "@/content/Navigation.json";
export const metadata = {
  title: "Five jobs you can hand to automation this month",
  description:
    "Missed-call text-back, enquiry follow-ups, review requests, booking reminders and enquiry routing. What each does, what to write and what to watch.",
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
                src="/images/blog/five-jobs-to-automate/post.2026-10-28-2.webp"
                alt="A monitor on a concrete desk showing an automation workflow: new enquiry, reply sent, booking reminder, review request, invoice chased."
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
                Five jobs you can hand to automation this month
              </h1>
              <p className="mt-5 max-w-[46ch] text-[1rem] font-medium leading-[1.3] tracking-[-0.04em] text-ink-0/60 lg:mt-[30px] lg:text-[1.125rem]">
                Missed-call text-back, enquiry follow-ups, review requests,
                booking reminders and enquiry routing. What each does, what to
                write and what to watch.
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
                  Five jobs you can hand to automation this month are
                  missed-call text-back, enquiry follow-ups, review requests
                  after a visit, booking confirmations and reminders, and
                  routing enquiries to the right person. Each one is repetitive,
                  time-sensitive and easy to forget on a busy day, which is the
                  kind of work software does reliably. You write the messages
                  once, set the rules, and they go out every time.
                </p>
                <p>
                  Start with one. Run it for a fortnight, read what it sends,
                  and adjust the wording before you add the next.
                </p>
                <h2>1. Missed-call text-back</h2>
                <p>
                  When a call goes unanswered, the caller gets an automatic text
                  within moments. It says who you are, that you've seen the
                  call, and what happens next: a call-back, a link to book, or a
                  way to send details.
                </p>
                <p>
                  <strong>Why it's worth doing.</strong>
                  {
                    " The caller wanted something sorted now. A quick reply keeps them talking to you rather than ringing the next name on the list."
                  }
                </p>
                <p>
                  <strong>What to write.</strong>
                  {
                    " Keep it short and human: \"Hi, it's [name] at [business]. Sorry we missed your call, we're with a customer. We'll ring you back by [time], or reply here with what you need.\""
                  }
                </p>
                <p>
                  <strong>Watch out for</strong>
                  {
                    " promising a call-back time you can't keep. Pick a window you'll actually hit, every time."
                  }
                </p>
                <h2>2. Enquiry follow-ups</h2>
                <p>
                  The moment someone fills in your contact form or sends a
                  message, they get an instant reply confirming you've got it
                  and saying what happens next. That reply can be a text, an
                  email or a call-back. If they go quiet after you've sent a
                  quote, one follow-up a few days later checks in.
                </p>
                <p>
                  <strong>Why it's worth doing.</strong>
                  {
                    " Someone shopping around may contact several businesses at once. A fast, clear reply shows you're organised before you've even spoken."
                  }
                </p>
                <p>
                  <strong>What to write.</strong>
                  {
                    " Repeat back what they asked about, say when a person will be in touch, and give one next step. For the follow-up after a quote, one friendly nudge is enough. Don't build a sequence of five."
                  }
                </p>
                <p>
                  <strong>Watch out for</strong>
                  {
                    " replies that are obviously a template and say nothing. Use their name and their request if your form captures them, and stop the follow-ups the moment they reply."
                  }
                </p>
                <h2>3. Review requests after a visit</h2>
                <p>
                  After each visit or booking, the customer gets a short message
                  asking for a Google review, with a direct link to the review
                  form.
                </p>
                <p>
                  <strong>Why it's worth doing.</strong>
                  {
                    " People read reviews before choosing who to call, and a steady flow of recent ones shows you're active. Asking is the step that slips most easily on a busy day, so let the system do it."
                  }
                </p>
                <p>
                  <strong>What to write.</strong>
                  {
                    " Thank them, ask one simple question, and give the link. Send it soon after the visit, while it's fresh."
                  }
                </p>
                <p>
                  <strong>Watch out for</strong>
                  {
                    " Google's review rules, which don't allow paying or rewarding people for reviews, or only asking the customers you expect to be happy. Ask everyone, the same way. Mind the UK rules on texts and emails too: marketing messages need the person's consent under PECR, or the \"soft opt-in\" for existing customers, with an easy way to opt out. A review request sits close to that line, so the safe course is to tell customers at booking that you'll ask for feedback, and always include an opt-out. This isn't legal advice; the ICO's guidance is the place to check."
                  }
                </p>
                <h2>4. Booking confirmations and reminders</h2>
                <p>
                  When someone books, they get a confirmation straight away with
                  the date, time, address and anything they need to bring. A day
                  or so before, a reminder arrives with a simple way to
                  rearrange.
                </p>
                <p>
                  <strong>Why it's worth doing.</strong>
                  {
                    ' A confirmation heads off "did my booking go through?" calls. A reminder gives people the chance to move an appointment rather than simply not turning up, which frees the slot for someone else.'
                  }
                </p>
                <p>
                  <strong>What to write.</strong>
                  {
                    " The essentials only: when, where, what to bring and how to change it. Add parking or access notes if people often ask about them. Keep offers out of these messages, so they stay service messages rather than marketing."
                  }
                </p>
                <p>
                  <strong>Watch out for</strong>
                  {
                    " reminders from a system that doesn't know about changes. If someone rearranges by phone, update the booking system too, or they'll be reminded about the wrong day."
                  }
                </p>
                <h2>5. Routing enquiries to the right person</h2>
                <p>
                  Every enquiry lands with the person who can deal with it. A
                  quote request goes to whoever prices jobs, a booking change
                  goes to whoever runs the diary, and a complaint goes to the
                  owner. Your contact form asks one question, "What's this
                  about?", and the answer decides where it goes.
                </p>
                <p>
                  <strong>Why it's worth doing.</strong>
                  {
                    " In a shared inbox, everyone assumes someone else has it. Routing gives every message an owner."
                  }
                </p>
                <p>
                  <strong>What to write.</strong>
                  {
                    " Almost nothing. This one is about rules: a short list of enquiry types, one owner for each, and a fallback for anything that doesn't fit."
                  }
                </p>
                <p>
                  <strong>Watch out for</strong>
                  {
                    " holidays and sick days. Every route needs a backup person, or messages sit unanswered while someone's away."
                  }
                </p>
                <h2>Where we come in</h2>
                <p>
                  {
                    "We build these for small businesses: speed-to-lead replies the moment someone enquires, automatic review requests after each visit or booking, and welcome, birthday and win-back messages. They sit alongside an AI chat assistant for your website and an AI voice receptionist for missed calls. See how it all fits together on our "
                  }
                  <a href="/ai">AI systems page</a>.
                </p>
              </article>
            </div>
            <nav
              aria-label="More posts"
              className="mt-[60px] grid max-w-[600px] gap-1 lg:mt-[100px]"
            >
              <a
                href="/blog/do-you-own-your-website"
                className="blog-card group relative flex aspect-[600/182] flex-col justify-center overflow-hidden rounded-[14px] bg-[#0a0a0a] px-6 text-ink-1000 lg:px-10 "
              >
                <Image
                  src="/images/blog/do-you-own-your-website/strip.2026-10-28.webp"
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
                  Do you actually own your website? Questions to ask before you
                  sign
                </span>
              </a>
              <a
                href="/blog/ai-voice-receptionist"
                className="blog-card group relative flex aspect-[600/182] flex-col justify-center overflow-hidden rounded-[14px] bg-[#0a0a0a] px-6 text-ink-1000 lg:px-10 items-end text-right"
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
                  className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/55 to-black/20"
                />
                <span className="relative text-[0.75rem] font-medium tracking-[-0.04em] text-ink-1000/80">
                  Next
                </span>
                <span className="relative mt-2 max-w-[24ch] text-[1.125rem] font-medium leading-[1.2] tracking-[-0.04em] text-pretty lg:text-[1.375rem]">
                  How an AI voice receptionist handles your missed and
                  out-of-hours calls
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
