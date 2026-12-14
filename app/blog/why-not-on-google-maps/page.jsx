import { Footer } from "@/sections/Footer";
import { HeaderBar } from "@/components/HeaderBar";
import Image from "next/image";
import dataAgency from "@/content/Agency.json";
import dataNavigation from "@/content/Navigation.json";
export const metadata = {
  title:
    "Why doesn't my business show on Google Maps? Check this before blaming your website",
  description:
    "Not showing on Google Maps is usually a Google Business Profile problem, not a website one. Five checks you can do today, in order, and who fixes each.",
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
                <time dateTime="2026-11-01">1 November 2026</time>
              </p>
              <h1 className="mt-5 text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.06em] [text-wrap:balance] lg:text-[3.75rem] lg:leading-[1.1]">
                Why doesn't my business show on Google Maps? Check this before
                blaming your website
              </h1>
              <p className="mt-5 max-w-[46ch] text-[1rem] font-medium leading-[1.3] tracking-[-0.04em] text-ink-0/60 lg:mt-[30px] lg:text-[1.125rem]">
                Not showing on Google Maps is usually a Google Business Profile
                problem, not a website one. Five checks you can do today, in
                order, and who fixes each.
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
                  When a business doesn't show on Google Maps, there are usually
                  three causes: the Google Business Profile is missing or
                  unverified, the profile says the wrong things (category,
                  address, service area), or it's there but too far down for the
                  search being made. Your website is rarely the first culprit.
                  Start by searching your exact business name on your phone.
                  What you see tells you which of the checks below to do first.
                </p>
                <h2>Check 1: Search for your own business name</h2>
                <p>
                  Open Google Maps on your phone and type your business name
                  exactly as customers know it. Then do the same in the normal
                  Google search box.
                </p>
                <ul>
                  <li>
                    <strong>
                      Your profile appears with a photo, opening hours and
                      reviews.
                    </strong>
                    {
                      " You exist on Maps. The problem is ranking, so skip to check 4."
                    }
                  </li>
                  <li>
                    <strong>
                      Something appears, but it's wrong or half empty.
                    </strong>
                    {
                      " Someone, possibly a previous owner, may have created it. Go to check 2."
                    }
                  </li>
                  <li>
                    <strong>Nothing appears at all.</strong>
                    {
                      " You probably have no profile, or it has been suspended. Go to check 2."
                    }
                  </li>
                </ul>
                <p>
                  Also look for duplicates. Two profiles for one business,
                  perhaps from a move or a rebrand, can split your reviews and
                  confuse Google about which one to show.
                </p>
                <h2>
                  Check 2: Is your Google Business Profile claimed and verified?
                </h2>
                <p>
                  Maps listings come from Google Business Profile, a free tool.
                  A profile you haven't claimed, or haven't finished verifying,
                  is much less likely to appear well, if it appears at all.
                </p>
                <p>
                  Search for your business while signed in to the Google account
                  you think owns it. If you're the owner, you'll see options to
                  edit your profile straight from the results. If you only see a
                  prompt to claim it, you aren't recognised as the owner yet.
                </p>
                <p>Things to look for:</p>
                <ul>
                  <li>
                    A "claim this business" or "verify" prompt that was never
                    completed.
                  </li>
                  <li>
                    A profile owned by an old email address, a former employee
                    or a web designer who set it up years ago.
                  </li>
                  <li>
                    A notice that the profile has been suspended. Google
                    explains the reason in your dashboard, and you can appeal
                    from there.
                  </li>
                </ul>
                <p>
                  Who fixes it: you, or whoever manages your marketing. It's
                  free, but verification can need a postcard, a phone call or a
                  short video, so start early.
                </p>
                <h2>Check 3: Do the basics match reality?</h2>
                <p>
                  Once the profile is yours, read it as a stranger would. Google
                  can only match you to a search if the details are right.
                </p>
                <ol>
                  <li>
                    <strong>Name.</strong>
                    {
                      " It should be your real trading name, as it appears on your shop front or invoices. Adding keywords to the name is against Google's guidelines and can get a profile suspended."
                    }
                  </li>
                  <li>
                    <strong>Primary category.</strong>
                    {
                      ' This is one of the strongest signals you control. "Hairdresser" and "Beauty salon" are not the same thing. Pick the one that describes the main thing customers come for, then add secondary categories for the rest.'
                    }
                  </li>
                  <li>
                    <strong>Address or service area.</strong>
                    {
                      " A shop or clinic has a public address. A plumber who works from home and travels to customers can hide the address and list the areas served instead."
                    }
                  </li>
                  <li>
                    <strong>Opening hours.</strong>
                    {
                      ' Include bank holiday changes. A profile showing "closed" at the wrong moment loses calls.'
                    }
                  </li>
                  <li>
                    <strong>Phone number and website link.</strong>
                    {" Check both work. Ring the number from another phone."}
                  </li>
                </ol>
                <p>Who fixes it: you. It's a quick job once you have access.</p>
                <h2>Check 4: Are you there, just not near the top?</h2>
                <p>
                  Plenty of businesses appear on Maps but sit below competitors
                  for the searches that matter, like "dentist near me" or
                  "plumber near me". Google weighs roughly three things: how
                  relevant your profile is to the search, how close you are to
                  the person searching, and how well known and trusted you
                  appear.
                </p>
                <p>
                  Distance is the one you can't change. The other two you can:
                </p>
                <ul>
                  <li>
                    <strong>Relevance:</strong>
                    {
                      " complete every section, add your services, and write a plain description of what you do and where."
                    }
                  </li>
                  <li>
                    <strong>Reputation:</strong>
                    {
                      " ask happy customers for reviews, and reply to every one, good or bad."
                    }
                  </li>
                  <li>
                    <strong>Activity:</strong>
                    {
                      " fresh photos, and the odd update, show the business is open and working."
                    }
                  </li>
                </ul>
                <p>
                  Here is a worked example, not data. Say you run a salon and
                  appear below two others for "hairdresser near me" even though
                  your reviews are good. Compare the three profiles side by
                  side: who has more photos, who lists services, who replies to
                  reviews. The gap is usually something you can close with an
                  afternoon's work.
                </p>
                <p>
                  Nobody can promise a place at the top of Maps, and anyone who
                  does should make you cautious. You can only remove the reasons
                  for being lower.
                </p>
                <h2>Check 5: Only now, look at your website</h2>
                <p>
                  Your website does matter, just later than people expect.
                  Google looks at it to confirm what you do and where. Check
                  that:
                </p>
                <ul>
                  <li>
                    Your business name, address and phone number on the site
                    match the profile exactly.
                  </li>
                  <li>
                    The pages say what you do and which area you cover, in words
                    a customer would use.
                  </li>
                  <li>The site loads properly on a phone.</li>
                </ul>
                <p>
                  If those are fine, a redesign won't fix a Maps problem. If the
                  site is thin, out of date or hard to use on a phone, then it's
                  worth improving, but it's the last check, not the first.
                </p>
                <h2>Where we come in</h2>
                <p>
                  {
                    "If your profile is sorted and the website is what's letting you down, our "
                  }
                  <a href="/services/web-design">web design</a>
                  {
                    " service builds fast, clear sites by hand. If the profile and local search are the issue, our "
                  }
                  <a href="/services/seo">SEO</a>
                  {
                    " work covers it, and you may well be able to do checks 1 to 4 yourself for free."
                  }
                </p>
              </article>
            </div>
            <nav
              aria-label="More posts"
              className="mt-[60px] grid max-w-[600px] gap-1 lg:mt-[100px]"
            >
              <a
                href="/blog/new-website-or-redesign"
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
                  Do I need a new website or just a redesign? How to tell which
                </span>
              </a>
              <a
                href="/blog/do-you-own-your-website"
                className="blog-card group relative flex aspect-[600/182] flex-col justify-center overflow-hidden rounded-[14px] bg-[#0a0a0a] px-6 text-ink-1000 lg:px-10 items-end text-right"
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
                  className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/55 to-black/20"
                />
                <span className="relative text-[0.75rem] font-medium tracking-[-0.04em] text-ink-1000/80">
                  Next
                </span>
                <span className="relative mt-2 max-w-[24ch] text-[1.125rem] font-medium leading-[1.2] tracking-[-0.04em] text-pretty lg:text-[1.375rem]">
                  Do you actually own your website? Questions to ask before you
                  sign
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
