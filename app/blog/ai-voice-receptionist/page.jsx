import { Footer } from "@/sections/Footer";
import { HeaderBar } from "@/components/HeaderBar";
import Image from "next/image";
import dataAgency from "@/content/Agency.json";
import dataNavigation from "@/content/Navigation.json";
export const metadata = {
  title: "AI voice receptionist: how it handles missed calls",
  description:
    "What happens when an AI receptionist picks up a call you couldn't, what it knows, when it hands over to you, and how to sense-check the cost.",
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
                src="/images/blog/ai-voice-receptionist/post.2026-10-28-2.webp"
                alt="Inside a luxury saloon at dusk, quilted leather and wood, the dashboard screen showing an assistant answering a call and booking Thursday at 2:30."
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
                How an AI voice receptionist handles your missed and
                out-of-hours calls
              </h1>
              <p className="mt-5 max-w-[46ch] text-[1rem] font-medium leading-[1.3] tracking-[-0.04em] text-ink-0/60 lg:mt-[30px] lg:text-[1.125rem]">
                What happens when an AI receptionist picks up a call you
                couldn't, what it knows, when it hands over to you, and how to
                sense-check the cost.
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
                  An AI voice receptionist answers the calls you can't take,
                  when you're busy, on another line or closed, and talks to the
                  caller in a natural, friendly voice. It answers their
                  questions using information about your business, takes their
                  details and passes the enquiry straight to you. If you use a
                  booking system or calendar, it can book them in there and
                  then.
                </p>
                <h2>What happens when a call comes in</h2>
                <p>Here's the journey from the caller's side.</p>
                <ol>
                  <li>
                    <strong>The call goes unanswered.</strong>
                    {
                      " You're with a customer, the line's busy or it's after hours. Most business lines and mobiles can forward unanswered calls, or calls outside set hours, to another number. That's the usual way a missed-call service is connected, so customers keep ringing the number they already have."
                    }
                  </li>
                  <li>
                    <strong>The receptionist picks up.</strong>
                    {
                      " It greets the caller in your business's name and asks how it can help."
                    }
                  </li>
                  <li>
                    <strong>It answers what it can.</strong>
                    {
                      " Opening hours, where you are, which services you offer, typical prices, whether you cover their area: the questions you answer over and over."
                    }
                  </li>
                  <li>
                    <strong>It takes the details.</strong>
                    {
                      " Name, number, what they need, and anything useful for the job, such as an address or the kind of appointment."
                    }
                  </li>
                  <li>
                    <strong>It books, or hands over.</strong>
                    {
                      " If you use a booking system or calendar, it can book them into a free slot. If not, or if the request needs you, the enquiry is passed straight to you to follow up."
                    }
                  </li>
                </ol>
                <p>
                  The caller gets an answer instead of a ringtone. You get an
                  enquiry with the details written down, instead of a missed
                  call from a number you don't recognise.
                </p>
                <h2>What it knows, and what it doesn't</h2>
                <p>
                  The receptionist is tailored to your business. Before it takes
                  a call, it's set up with your services, prices, opening hours,
                  location and the questions customers usually ask. That's what
                  lets it sound like part of your business rather than a call
                  centre.
                </p>
                <p>
                  It only knows what it's been told. It won't know the van broke
                  down this morning, or the price you agreed with a regular last
                  week. So two habits matter:
                </p>
                <ul>
                  <li>
                    <strong>Keep its information current.</strong>
                    {
                      " When your prices, hours or services change, its information needs to change too."
                    }
                  </li>
                  <li>
                    <strong>Hand over rather than guess.</strong>
                    {
                      " Anything outside its brief, such as a complaint, a complicated quote or a sensitive conversation, should become a message for you, not an improvised answer."
                    }
                  </li>
                </ul>
                <h2>Missed and out-of-hours, not every call</h2>
                <p>
                  The standard set-up covers your missed and out-of-hours calls
                  on one site. You still answer when you can, and the
                  receptionist only steps in when you can't.
                </p>
                <p>
                  That keeps you in charge. Your regulars still reach you
                  whenever you're free, and the conversations that need a person
                  still come to a person. If you'd rather have every call
                  answered by the receptionist, or you run more than one site,
                  both are possible and quoted separately.
                </p>
                <h2>Being straight with callers</h2>
                <p>
                  It's worth being open with callers about who, or what, they're
                  talking to.
                </p>
                <ul>
                  <li>
                    <strong>Say it's an automated assistant.</strong>
                    {
                      " A short line at the start of the call is fairer to callers and avoids awkwardness later."
                    }
                  </li>
                  <li>
                    <strong>Cover it in your privacy notice.</strong>
                    {
                      " If calls are recorded or transcribed, or callers' details are stored, UK GDPR expects you to tell people how their information is used. This isn't legal advice; the ICO's guidance is the place to check."
                    }
                  </li>
                  <li>
                    <strong>Plan for urgent calls.</strong>
                    {
                      " If some calls can't wait until morning, decide in advance what those callers should be told and how you can be reached."
                    }
                  </li>
                </ul>
                <h2>What it costs, and how to sense-check it</h2>
                <p>
                  Our AI Voice Receptionist is £349 a month, or £299 a month if
                  you're on our Scale plan. On a 12-month agreement there's no
                  setup fee; if you'd rather go month to month, with 30 days'
                  notice, there's a one-time £495 setup.
                </p>
                <p>
                  On its own, it includes 600 minutes of calls a month, then 25p
                  a minute. On the Scale plan, calls are covered up to 1,500
                  minutes a month on a fair-use basis.
                </p>
                <p>
                  To see whether 600 minutes suits you, use your own call log.
                  Here's a worked example, not data: if a typical call lasts
                  three minutes, 600 minutes covers 200 calls a month, around 46
                  a week. If you went 100 minutes over in a month, that would
                  add £25.
                </p>
                <p>
                  Then weigh the monthly cost against what missed calls cost
                  you. As another worked example, if a typical job is worth
                  £120, the receptionist at £349 a month needs to win you about
                  three extra jobs a month to cover itself. Run the sum with
                  your own figures before you decide.
                </p>
                <h2>Where we come in</h2>
                <p>
                  {
                    "We set up the AI Voice Receptionist around your business, from the questions it answers to how enquiries reach you. You can see the full pricing on our "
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
                href="/blog/five-jobs-to-automate"
                className="blog-card group relative flex aspect-[600/182] flex-col justify-center overflow-hidden rounded-[14px] bg-[#0a0a0a] px-6 text-ink-1000 lg:px-10 "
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
                  className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20"
                />
                <span className="relative text-[0.75rem] font-medium tracking-[-0.04em] text-ink-1000/80">
                  Previous
                </span>
                <span className="relative mt-2 max-w-[24ch] text-[1.125rem] font-medium leading-[1.2] tracking-[-0.04em] text-pretty lg:text-[1.375rem]">
                  Five jobs you can hand to automation this month
                </span>
              </a>
              <a
                href="/blog/ai-search-recommendations"
                className="blog-card group relative flex aspect-[600/182] flex-col justify-center overflow-hidden rounded-[14px] bg-[#0a0a0a] px-6 text-ink-1000 lg:px-10 items-end text-right"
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
                  className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/55 to-black/20"
                />
                <span className="relative text-[0.75rem] font-medium tracking-[-0.04em] text-ink-1000/80">
                  Next
                </span>
                <span className="relative mt-2 max-w-[24ch] text-[1.125rem] font-medium leading-[1.2] tracking-[-0.04em] text-pretty lg:text-[1.375rem]">
                  How ChatGPT and Google's AI answers decide which businesses to
                  recommend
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
