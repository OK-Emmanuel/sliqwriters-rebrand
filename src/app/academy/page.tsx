import Image from "next/image";
import { Footer } from "@/components/footer";
import { Arrow, Button, Eyebrow, JsonLd } from "@/components/ui";
import { whatsappUrl } from "@/lib/copy";
import { seo } from "@/lib/seo";

const registerUrl = "https://selar.co/camp";
const waitlistUrl = "https://chat.whatsapp.com/ImAlYpRB3XLCQLLPC1WB17";
const email = "sliqwritersacademy@gmail.com";
const description =
  "A five-week live online program for African copywriters and marketers. Learn to price your work, find clients and turn one-off projects into retainers.";

export const metadata = seo(
  "SLiQWriterS Academy | CAMP",
  description,
  "/academy",
);

const modules = [
  [
    "Niching, Positioning & Pricing Like a Pro",
    "How to pick a niche, define your offer, and price your services so you're attracting serious clients only.",
  ],
  [
    "Getting Clients Without Begging",
    "Cold outreach, LinkedIn strategy, referral systems, and Upwork/Fiverr done the right way. Build a pipeline that fills itself.",
  ],
  [
    "Getting Clients Without Begging 2",
    "Elite inbound client acquisition methods. How to become a go-to in your field and fill your client pipeline without outreach.",
  ],
  [
    "Retainers, Proposals & Client Management",
    "How to move clients from one-off projects to monthly retainers. Proposal writing, contracts, managing scope, keeping clients happy.",
  ],
  [
    "Building Your Brand & Long-Term Income",
    "LinkedIn ghostwriting, content marketing, platform monetization. How to turn your expertise into multiple revenue streams.",
  ],
];

export default function Academy() {
  return (
    <>
      <main id="main">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Course",
            name: "SLiQWriterS Academy CAMP",
            description,
            provider: { "@type": "Organization", name: "SLiQWriterS Academy" },
            hasCourseInstance: {
              "@type": "CourseInstance",
              courseMode: "online",
              instructor: { "@type": "Person", name: "Deh Chukwuka" },
            },
          }}
        />
        <section className="border-b border-line py-14 lg:py-20">
          <div className="container grid items-center gap-10 md:grid-cols-[1.4fr_1fr] lg:gap-20">
            <div>
              <Eyebrow>SLiQWriterS Academy · CAMP</Eyebrow>
              <h1 className="text-[clamp(2.5rem,4.8vw,4.75rem)]">
                Africa&apos;s go-to academy for copywriters &amp; marketers
                building profitable careers
              </h1>
              <p className="mt-6 max-w-lg text-lg text-muted">
                Stop being a broke copywriter &amp; marketer. Start getting paid
                like a real pro.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Button href={registerUrl}>Register for CAMP</Button>
                <a className="text-link" href="#curriculum">
                  Explore the curriculum
                </a>
              </div>
            </div>
            <figure className="border-b border-line">
              <Image
                src="/images/founder.jpg"
                width={584}
                height={730}
                sizes="(min-width: 1440px) 500px, (min-width: 768px) 38vw, 100vw"
                alt="Deh Chukwuka, founder and chief tutor"
                className="aspect-[5/4] w-full object-cover object-top md:aspect-[4/5]"
              />
              <figcaption className="flex flex-wrap justify-between gap-2 py-4 text-xs">
                <strong>Deh Chukwuka</strong>
                <span className="text-muted">Founder &amp; chief tutor</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="section">
          <div className="container grid gap-8 md:grid-cols-[1fr_1.4fr] lg:gap-24">
            <div>
              <Eyebrow>A note from Deh</Eyebrow>
              <h2>They have the skill but lack the system.</h2>
            </div>
            <div className="space-y-5 text-muted">
              <p>
                I&apos;ve been a copywriter since 2013. In that time, I&apos;ve
                seen hundreds of talented African copywriters and marketers
                leave too much money on the table. And it&apos;s not because
                they are not known. It&apos;s simply because nobody taught them
                how to package, price, pitch, and close.
              </p>
              <p>
                SLiQWriterS Academy CAMP exists to close that gap. This
                isn&apos;t a course where we yap yap yap! It&apos;s a program
                built on what actually works to get clients, build retainers,
                and earn global income from Nigeria or anywhere on the
                continent.
              </p>
              <p className="border-l-4 border-yellow pl-5 text-ink">
                Deh Chukwuka has generated $3M+ in revenue for clients using the
                same frameworks taught inside the Academy.
              </p>
            </div>
          </div>
        </section>

        <section id="curriculum" className="section bg-ink text-paper">
          <div className="container grid items-start gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
            <div>
              <Eyebrow>The curriculum</Eyebrow>
              <h2>What you&apos;ll learn</h2>
              <p className="mt-6 max-w-md text-white/75">
                Every skill you need to go from talented copywriter or marketer
                to well-paid professional.
              </p>
              <div className="mt-8">
                <Button href={registerUrl}>Register for CAMP</Button>
              </div>
            </div>
            <ol className="divide-y divide-white/25 border-y border-white/25">
              {modules.map(([title, detail], i) => (
                <li
                  key={title}
                  className="grid grid-cols-[auto_1fr] gap-5 py-6 lg:gap-8"
                >
                  <span className="font-mono text-lg text-yellow">
                    <span className="sr-only">Module </span>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p className="mt-3 text-white/75">{detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section border-b border-line">
          <div className="container grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <Eyebrow>Before you register</Eyebrow>
              <h2>This program is not for you if…</h2>
              <ul className="mt-6 list-disc space-y-3 pl-5 text-muted">
                <li>
                  You&apos;re still learning the fundamentals of copywriting and
                  marketing. We have a beginner program for that; this is not
                  it.
                </li>
                <li>
                  You&apos;re looking for a get-rich-quick shortcut with zero
                  effort.
                </li>
                <li>You&apos;re not ready to implement what you learn.</li>
              </ul>
              <p className="mt-6">
                We&apos;ll be direct: this program is rigorous. There are
                sessions, practicals, assignments and implementation exercises.
                It is not a passive course you watch while lying down. You will
                be challenged and you will be better for it.
              </p>
            </div>
            <div>
              <Eyebrow>The schedule</Eyebrow>
              <h2>How the program works</h2>
              <dl className="mt-6 divide-y divide-line border-y border-line">
                {[
                  [
                    "Duration",
                    "5 weeks of live sessions, practicals and implementation.",
                  ],
                  [
                    "Format",
                    "100% virtual. Classes run 2–3 hours per session on scheduled weekdays.",
                  ],
                  [
                    "Saturday sessions",
                    "Weekly open sessions on the Academy Telegram group for Q&As, reviews and community wins.",
                  ],
                ].map(([label, detail]) => (
                  <div key={label} className="py-4">
                    <dt className="font-semibold">{label}</dt>
                    <dd className="mt-1 text-muted">{detail}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="mt-8">Resources included</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
                <li>Class materials and session notes</li>
                <li>PDFs, templates and swipe files</li>
                <li>Video recordings of all sessions</li>
                <li>Access to the expert community</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section bg-white">
          <div className="container grid items-start gap-10 md:grid-cols-2 lg:gap-20">
            <div>
              <Eyebrow>Payment plans</Eyebrow>
              <h2>Pay 50% to secure your spot.</h2>
              <p className="mt-6 text-muted">
                Complete the balance before or during the first week of class.
              </p>
              <div className="mt-8">
                <Button href={registerUrl} dark>
                  Register for CAMP
                </Button>
              </div>
            </div>
            <div className="border border-line bg-paper p-6 lg:p-10">
              <h3>To pay directly</h3>
              <dl className="my-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-y border-line py-6">
                <dt>Bank</dt>
                <dd>UBA</dd>
                <dt>Account name</dt>
                <dd>SLiQWriterS</dd>
                <dt>Account number</dt>
                <dd className="font-mono">1025502658</dd>
              </dl>
              <p className="text-sm">
                Send proof of payment to{" "}
                <a className="break-words underline" href={`mailto:${email}`}>
                  {email}
                </a>
                .
              </p>
              <a className="text-link mt-4" href={whatsappUrl}>
                WhatsApp: +2348133720549 <Arrow />
              </a>
            </div>
          </div>
        </section>

        <section className="section border-y border-line">
          <div className="container">
            <Eyebrow>Academy graduates</Eyebrow>
            <h2>What people are saying</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:gap-20">
              {[
                [
                  "I came in with inconsistent clients and left with a system I still use today. The client acquisition frameworks alone were worth 10x the fee.",
                  "Academy Graduate",
                ],
                [
                  "I joined the Academy with zero clients. Six weeks later, I landed my first $500 retainer. The systems work if you work them.",
                  "Academy Graduate · Nigeria",
                ],
              ].map(([quote, credit]) => (
                <figure key={credit} className="border-l-4 border-yellow pl-6">
                  <blockquote className="text-xl leading-relaxed">
                    “{quote}”
                  </blockquote>
                  <figcaption className="mt-4 text-sm text-muted">
                    {credit}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container grid gap-10 md:grid-cols-2 lg:gap-20">
            <div>
              <Eyebrow>Why SLiQWriterS Academy?</Eyebrow>
              <h2>Learn from Deh Chukwuka</h2>
              <p className="mt-6 text-muted">
                Our founder and chief tutor has spent over ten years working
                with clients worldwide. Now he&apos;s helping professionals in
                the digital space achieve what he&apos;s achieved and exceed it.
              </p>
              <h3 className="mt-8">At the Academy</h3>
              <p className="mt-4 text-muted">
                We&apos;ve tutored over 500 professionals and helped them become
                confident at getting clients. In just two years, we&apos;ve
                guided 50+ copywriters and marketers earning above $1,000 per
                month.
              </p>
            </div>
            <div>
              <h3>Deh&apos;s experience</h3>
              <ul className="mt-5 list-disc space-y-3 pl-5 text-muted">
                <li>Top-rated freelancer across freelance platforms</li>
                <li>
                  Generated over $3M for clients and himself within two years
                </li>
                <li>Worked with leading brands worldwide</li>
                <li>
                  Trained over 500 professionals to become certified
                  professionals and freelancers
                </li>
                <li>Runs an $11,000/month copywriting and marketing agency</li>
                <li>Over 30K followers on LinkedIn</li>
                <li>Named among the top 50 creators on LinkedIn Nigeria</li>
                <li>Top 1% LinkedIn creator worldwide (Favikon)</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container grid items-end gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
            <div>
              <Eyebrow>The next cohort</Eyebrow>
              <h2>Your career shouldn&apos;t depend on luck or location.</h2>
              <p className="mt-6">
                You already have the talent. Come get the tools. New cohort.
                Limited seats. Applications reviewed within 24 hours.
              </p>
              <p className="mt-4">
                See you in class.
                <br />— Deh Chukwuka, Founder · SLiQWriterS Academy
              </p>
            </div>
            <div>
              <p className="mb-4">Join the Academy WhatsApp group:</p>
              <Button href={waitlistUrl} dark>
                Join Academy waitlist
              </Button>
              <nav
                aria-label="Academy contact links"
                className="mt-8 flex flex-wrap gap-5"
              >
                {[
                  [
                    "Instagram",
                    "https://www.instagram.com/sliqwritersacademy/",
                  ],
                  ["Facebook", "https://www.facebook.com/sliqwritersacademy"],
                  [
                    "LinkedIn",
                    "https://www.linkedin.com/company/sliqwritersacademy/",
                  ],
                  ["Email", `mailto:${email}`],
                ].map(([label, url]) => (
                  <a key={label} href={url} className="text-link">
                    {label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
