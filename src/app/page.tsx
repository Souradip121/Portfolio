import { DATA } from "@/data/resume";
import { getReeldropMrr } from "@/lib/trustmrr";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";

// Re-render at most hourly so the TrustMRR number stays fresh.
export const revalidate = 3600;

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Label({
  en,
  bn,
  className,
}: {
  en: string;
  bn?: string;
  className?: string;
}) {
  return (
    <p className={cn("label flex flex-wrap items-baseline gap-x-2", className)}>
      <span>{en}</span>
      {bn && <span className="bn text-[14px] opacity-80">· {bn}</span>}
    </p>
  );
}

function SectionHead({
  id,
  en,
  bn,
  note,
}: {
  id?: string;
  en: string;
  bn: string;
  note?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1 border-b-2 border-ink px-5 py-4">
      <h2 id={id} className="mast text-[clamp(2.4rem,6vw,4rem)] uppercase">
        {en}
      </h2>
      <p className="flex flex-col items-end text-right">
        <span className="bn text-2xl leading-none text-sindoor">{bn}</span>
        {note && <span className="label mt-1 opacity-70">{note}</span>}
      </p>
    </div>
  );
}

function Arrow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block transition-transform group-hover:translate-x-1",
        className
      )}
    >
      →
    </span>
  );
}

export default async function Page() {
  const live = await getReeldropMrr();
  const mrrText = live ? `$${live.mrr.toLocaleString("en-US")}` : DATA.reeldrop.fallbackMrr;
  const year = new Date().getFullYear();

  const ticker = [
    `reeldrop.io MRR ${mrrText}${live ? ", verified on TrustMRR" : ""}`,
    "ScrollCat is live on Google Play",
    ...DATA.judged.map((h) => `Judge at ${h}`),
    "Winner, Smart India Hackathon 2024 (ISRO)",
    ...DATA.mentored.map((h) => `Mentor at ${h}`),
  ];

  const panels = [
    {
      title: "The Ledger",
      bn: "কাজ",
      text: "Where I've worked, from ISRO to reeldrop.",
      href: "#work",
      img: "/press/taxi.webp",
      alt: "Woodcut of a yellow Ambassador taxi on an old Kolkata street",
      blend: true,
    },
    {
      title: "Writing",
      bn: "লেখা",
      text: "Tutorials and notes on Medium and Towards AI.",
      href: DATA.contact.social.Medium.url,
      img: "/press/books.webp",
      alt: "Woodcut of the book stalls on College Street",
      blend: true,
    },
    {
      title: "The Workshop",
      bn: "প্রকল্প",
      text: "Things I built, shipped or won with.",
      href: "#projects",
      img: "/press/tram.webp",
      alt: "Woodcut of a Kolkata tram against a red sky",
      blend: false,
    },
  ];

  return (
    <main className="pb-10">
      {/* ── Masthead ─────────────────────────────────────────── */}
      <header className="grid border-b-2 border-ink lg:grid-cols-[1fr_230px]">
        <div className="pb-4 pt-6 lg:pr-6">
          <h1 className="mast whitespace-nowrap text-[clamp(3.1rem,12.6vw,10.4rem)] uppercase">
            Souradip Pal
          </h1>
          <div className="mt-4 border-t-[5px] border-double border-ink pt-2">
            <p className="text-center font-mast text-[clamp(11px,1.6vw,15px)] uppercase tracking-[0.32em]">
              {DATA.role} · Kolkata · Issue {year}
            </p>
          </div>
        </div>
        <div className="mb-4 flex flex-col justify-between gap-3 bg-sindoor p-5 text-paper lg:my-4">
          <p className="bn text-[1.75rem] leading-snug" lang="bn">
            কলকাতা থেকে,
            <br />
            ভালোবাসা নিয়ে
          </p>
          <p className="label text-[11px] leading-relaxed opacity-90">
            From Kolkata,
            <br />
            with love
          </p>
        </div>
      </header>

      {/* ── Ticker ───────────────────────────────────────────── */}
      <div className="ticker-wrap my-3 overflow-hidden border-2 border-ink bg-ink py-2 text-taxi">
        <div className="ticker flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
              {ticker.map((t) => (
                <li key={t} className="label whitespace-nowrap px-5">
                  <span className="mr-5 text-sindoor">◆</span>
                  {t}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* ── Cover story + Now building ───────────────────────── */}
      <section className="grid gap-[2px] border-2 border-ink bg-ink lg:grid-cols-[1fr_310px]">
        <article className="relative flex flex-col overflow-hidden bg-[#EFBC2E] md:min-h-[460px]">
          <div className="relative z-10 flex flex-1 flex-col justify-between gap-8 p-6 sm:p-8 md:max-w-[46%]">
            <Label en="Cover story" bn="প্রচ্ছদ কাহিনি" />
            <div>
              <h2 className="font-mast font-black leading-[0.92] [font-variation-settings:'wdth'_70,'opsz'_144]">
                <span className="block whitespace-nowrap text-[clamp(2.9rem,6vw,4.8rem)]">
                  {mrrText} MRR
                </span>
                <span className="mt-2 block text-[clamp(1.9rem,3.2vw,2.7rem)]">
                  Founding Engineer at{" "}
                  <Link
                    href={DATA.reeldrop.url}
                    {...ext}
                    className="underline decoration-[3px] underline-offset-[6px] hover:text-sindoor"
                  >
                    reeldrop.io
                  </Link>
                </span>
              </h2>
              <p className="mt-5 max-w-md text-[17px] leading-snug">
                {DATA.reeldrop.blurb}
              </p>
            </div>
            <p className="label flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
              <Link
                href={DATA.reeldrop.trustmrr}
                {...ext}
                className="underline underline-offset-4 hover:text-sindoor"
              >
                {live ? "Verified on TrustMRR ↗" : "See it on TrustMRR ↗"}
              </Link>
              {live?.growth30d && <span>{live.growth30d} MRR in 30 days</span>}
              {live?.subscriptions && (
                <span>{live.subscriptions} paying subscriptions</span>
              )}
              <span>Since June 2026</span>
            </p>
          </div>
          <div className="cover-art relative aspect-[5/4] md:absolute md:inset-y-0 md:left-[26%] lg:left-[36%] md:right-0 md:aspect-auto">
            <Image
              src="/press/ghat.webp"
              alt="Woodcut of a ghat on the Bhagirathi with a boat and the Howrah Bridge at sunset"
              fill
              priority
              sizes="(min-width: 1024px) 900px, 100vw"
              className="object-cover object-right"
            />
          </div>
        </article>

        <article className="flex flex-col bg-paper p-6">
          <Label en="Now building" bn="এখন বানাচ্ছি" />
          <h2 className="mast mt-3 text-[3.6rem]">{DATA.scrollcat.name}</h2>
          <p className="label mt-2 normal-case tracking-normal">
            A Reels limiter with a hungry cat.
          </p>
          <div className="relative mx-auto my-4 aspect-square w-full max-w-[260px]">
            <Image
              src="/press/scrollcat.webp"
              alt="Woodcut of the ScrollCat orange tabby sitting on a stack of books"
              fill
              sizes="260px"
              className="ink-art object-contain"
            />
          </div>
          <p className="text-[15px] leading-snug">{DATA.scrollcat.blurb}</p>
          <Link
            href={DATA.scrollcat.url}
            {...ext}
            className="group label mt-4 inline-flex items-center gap-2 self-start border-2 border-ink px-3 py-2 hover:bg-ink hover:text-paper"
          >
            Get it on Google Play <Arrow />
          </Link>
        </article>
      </section>

      {/* ── Picture panels + Wins ────────────────────────────── */}
      <section className="mt-3 grid gap-[2px] border-2 border-ink bg-ink sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_310px]">
        {panels.map((p) => (
          <Link
            key={p.title}
            href={p.href}
            {...(p.href.startsWith("http") ? ext : {})}
            className="group flex flex-col bg-paper"
          >
            <div className="relative aspect-[4/3.4] overflow-hidden border-b-2 border-ink lg:aspect-auto lg:min-h-[250px] lg:flex-1">
              <Image
                src={p.img}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 100vw"
                className={cn(
                  "object-cover transition-transform duration-500 group-hover:scale-[1.04]",
                  p.blend && "ink-art"
                )}
              />
              <span
                lang="bn"
                className="bn absolute left-3 top-3 border-2 border-ink bg-paper px-2.5 py-0.5 text-xl"
              >
                {p.bn}
              </span>
            </div>
            <div className="flex items-end justify-between gap-3 p-4">
              <div>
                <h3 className="font-mast text-lg font-bold uppercase tracking-wide">
                  {p.title}
                </h3>
                <p className="label mt-1 text-[11px] normal-case tracking-normal opacity-80">
                  {p.text}
                </p>
              </div>
              <Arrow className="text-xl" />
            </div>
          </Link>
        ))}

        <aside className="bg-sindoor p-6 text-paper sm:col-span-3 lg:col-span-1">
          <div className="flex items-end justify-between border-b border-paper/50 pb-3">
            <h2 className="mast text-5xl uppercase">Wins</h2>
            <span lang="bn" className="bn text-2xl">
              পুরস্কার
            </span>
          </div>
          <ul className="divide-y divide-paper/40">
            {DATA.wins.map((w) => (
              <li key={w.title} className="py-3">
                <p className="font-mast text-xl font-semibold leading-tight">
                  {w.title}
                </p>
                <p className="label mt-1 text-[11px] opacity-90">{w.detail}</p>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      {/* ── Editor's note ────────────────────────────────────── */}
      <section className="mt-3 grid gap-[2px] border-2 border-ink bg-ink md:grid-cols-[minmax(260px,360px)_1fr] xl:grid-cols-[360px_1fr_210px]">
        <div className="relative aspect-[4/5] bg-paper md:aspect-auto md:min-h-[440px]">
          <Image
            src="/press/me-woodcut.webp"
            alt={`Woodcut portrait of ${DATA.name} with the Howrah Bridge behind him`}
            fill
            sizes="(min-width: 768px) 360px, 100vw"
            className="ink-art object-cover object-top"
          />
        </div>
        <div className="bg-paper p-6 sm:p-8">
          <Label en="Editor's note" bn="সম্পাদকের কথা" />
          <blockquote className="mt-4 font-mast text-[clamp(2rem,4vw,3.2rem)] font-black leading-[0.98] [font-variation-settings:'wdth'_70,'opsz'_144]">
            “Same city. Different questions. Always a few more books.”
          </blockquote>
          <div className="dropcap mt-6 max-w-2xl text-[17.5px] leading-[1.6] [&_a]:underline [&_a]:decoration-sindoor [&_a]:decoration-2 [&_a]:underline-offset-4 hover:[&_a]:text-sindoor">
            <Markdown>{DATA.summary}</Markdown>
          </div>
          <p className="mt-6 border-t border-ink pt-3 text-[15px]">
            <span className="label mr-2">Toolbox</span>
            {DATA.skills.join(" · ")}
          </p>
        </div>
        <aside className="hidden flex-col justify-between gap-6 bg-paper p-5 xl:flex">
          <p className="label text-[12px] leading-[1.9]">
            Ideas
            <br />
            travel
            <br />
            farther
            <br />
            from
            <br />
            Kolkata.
          </p>
          <figure>
            <div className="relative aspect-[4/5] border-2 border-ink">
              <Image
                src={DATA.photoUrl}
                alt={`Photo of ${DATA.name}`}
                fill
                sizes="210px"
                className="newsprint-photo object-cover"
              />
            </div>
            <figcaption className="label mt-2 text-[10px] normal-case tracking-normal opacity-75">
              The uncarved version.
            </figcaption>
          </figure>
        </aside>
      </section>

      {/* ── Work ledger ──────────────────────────────────────── */}
      <section className="mt-3 scroll-mt-4 border-2 border-ink" id="work">
        <SectionHead en="The Work Ledger" bn="কাজের খাতা" note="Newest first" />
        <ol className="divide-y-2 divide-ink">
          {DATA.work.map((w) => (
            <li
              key={w.company}
              className="grid gap-x-8 gap-y-2 px-5 py-5 md:grid-cols-[170px_minmax(0,1fr)_minmax(0,1.25fr)]"
            >
              <p className="label pt-1 text-[12px]">
                {w.start} –<br className="hidden md:block" /> {w.end}
              </p>
              <div className="flex items-start gap-3">
                <div className="relative mt-1 size-10 shrink-0 overflow-hidden rounded-full border-2 border-ink bg-white">
                  <Image
                    src={w.logoUrl}
                    alt=""
                    fill
                    sizes="40px"
                    className="object-contain grayscale"
                  />
                </div>
                <div>
                  <Link
                    href={w.href}
                    {...ext}
                    className="font-mast text-2xl font-bold leading-tight hover:text-sindoor"
                  >
                    {w.company}
                  </Link>
                  <p className="italic">{w.title}</p>
                  <p className="label mt-0.5 text-[10.5px] opacity-70">
                    {w.location}
                  </p>
                </div>
              </div>
              <p className="text-[16px] leading-snug">{w.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Projects ─────────────────────────────────────────── */}
      <section className="mt-3 scroll-mt-4 border-2 border-ink" id="projects">
        <SectionHead en="From the Workshop" bn="কারখানা" note="Shipped, won, published" />
        <div className="grid gap-[2px] bg-ink sm:grid-cols-2 lg:grid-cols-3">
          {DATA.projects.map((p) => (
            <article key={p.title} className="flex flex-col bg-paper p-5">
              <Link
                href={p.href}
                {...ext}
                className="relative block aspect-[16/10] overflow-hidden border-2 border-ink bg-paper"
              >
                <Image
                  src={p.image}
                  alt={`Screenshot of ${p.title}`}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                  className="newsprint-photo object-cover transition-[filter] duration-300 hover:[filter:none]"
                />
              </Link>
              <p className="label mt-4 text-[11px] text-sindoor">{p.kicker}</p>
              <h3 className="mt-1 font-mast text-[1.9rem] font-black leading-none [font-variation-settings:'wdth'_75,'opsz'_144]">
                <Link href={p.href} {...ext} className="hover:text-sindoor">
                  {p.title}
                </Link>
              </h3>
              <p className="label mt-1 text-[10.5px] opacity-70">{p.dates}</p>
              <p className="mt-3 flex-1 text-[15.5px] leading-snug">{p.description}</p>
              <p className="label mt-3 text-[10.5px] normal-case tracking-normal opacity-75">
                {p.technologies.join(" · ")}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    {...ext}
                    className="label border-2 border-ink px-2 py-1 text-[11px] hover:bg-ink hover:text-paper"
                  >
                    {l.type} ↗
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Photo archive ────────────────────────────────────── */}
      <section className="mt-3 scroll-mt-4 border-2 border-ink" id="archive">
        <SectionHead en="The Photo Archive" bn="ছবির খাতা" note="From the hackathon floor" />
        <div className="grid grid-flow-dense auto-rows-[180px] grid-cols-2 gap-3 p-3 md:auto-rows-[250px] md:grid-cols-4">
          {DATA.gallery.map((g) => (
            <figure
              key={g.src}
              className={cn(
                "group relative overflow-hidden border-2 border-ink bg-ink",
                g.span === "feature" && "col-span-2 row-span-2",
                g.span === "wide" && "col-span-2",
                g.span === "tall" && "row-span-2"
              )}
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes={
                  g.span === "tall"
                    ? "(min-width: 768px) 300px, 50vw"
                    : "(min-width: 768px) 600px, 100vw"
                }
                style={{ objectPosition: g.pos }}
                className="object-cover transition duration-500 group-hover:scale-[1.03] md:[filter:grayscale(1)_contrast(1.1)] md:group-hover:[filter:none]"
              />
              <figcaption className="absolute bottom-2 left-2 right-2 border-2 border-ink bg-paper/95 px-2.5 py-1.5 sm:right-auto sm:max-w-[calc(100%-1rem)]">
                <p className="flex flex-wrap items-baseline gap-x-2 leading-tight">
                  <span className="label text-[10px] text-sindoor">{g.kicker}</span>
                  <span className="font-mast text-[14px] font-bold sm:text-[15px]">
                    {g.title}
                  </span>
                </p>
                <p className="label hidden text-[10px] normal-case tracking-normal opacity-70 sm:block">
                  {g.place}
                </p>
              </figcaption>
            </figure>
          ))}
          <div className="col-span-2 row-span-2 flex flex-col justify-between border-2 border-ink bg-taxi p-5">
            <p className="label">Scorecard · খতিয়ান</p>
            <div className="grid grid-cols-2 gap-4">
              {(
                [
                  [DATA.judged.length, "Hackathons judged"],
                  [DATA.mentored.length, "Hackathons mentored"],
                ] as const
              ).map(([n, l]) => (
                <div key={l}>
                  <p className="mast text-[clamp(4rem,9vw,6.5rem)]">
                    {String(n).padStart(2, "0")}
                  </p>
                  <p className="label mt-2 text-[11px]">{l}</p>
                </div>
              ))}
            </div>
            <p className="text-[15px] leading-snug">
              Three years after walking into Diversion 2k23 with zero skills, I&apos;m
              the one on the other side of the judging table.
            </p>
          </div>
        </div>
      </section>

      {/* ── On the panel ─────────────────────────────────────── */}
      <section className="mt-3 border-2 border-ink">
        <SectionHead en="On the Panel" bn="বিচারক · পরামর্শদাতা · আড্ডা" />
        <div className="grid gap-[2px] bg-ink md:grid-cols-3">
          {(
            [
              ["Judged", DATA.judged],
              ["Mentored", DATA.mentored],
            ] as const
          ).map(([title, list]) => (
            <div key={title} className="bg-paper p-5">
              <h3 className="label mb-3 text-sindoor">{title}</h3>
              <ol className="space-y-2">
                {list.map((h, i) => (
                  <li key={h} className="flex gap-3 font-mast text-xl leading-tight">
                    <span className="label pt-1 text-[11px] opacity-60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {h}
                  </li>
                ))}
              </ol>
            </div>
          ))}
          <div className="bg-paper p-5">
            <h3 className="label mb-3 text-sindoor">Community</h3>
            <ul className="space-y-4">
              {DATA.community.map((c) => (
                <li key={c.name}>
                  <Link
                    href={c.href}
                    {...ext}
                    className="font-mast text-xl font-bold leading-tight hover:text-sindoor"
                  >
                    {c.name}
                  </Link>
                  <p className="text-[15px] italic">
                    {c.role} · {c.period}
                  </p>
                  <p className="text-[15px] leading-snug">{c.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="grid gap-x-8 gap-y-3 border-t-2 border-ink px-5 py-4 md:grid-cols-2">
          <p className="text-[15px]">
            <span className="label mr-2 text-[11px]">Education</span>
            {DATA.education.map((e) => (
              <span key={e.school}>
                {e.degree},{" "}
                <Link href={e.href} {...ext} className="underline decoration-sindoor underline-offset-4">
                  {e.school}
                </Link>{" "}
                ({e.start} – {e.end})
              </span>
            ))}
          </p>
          <p className="text-[15px]">
            <span className="label mr-2 text-[11px]">Certified</span>
            {DATA.certifications.map((c, i) => (
              <span key={c.name}>
                {i > 0 && " · "}
                <Link href={c.url} {...ext} className="underline decoration-sindoor underline-offset-4">
                  {c.name}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────────── */}
      <section
        id="contact"
        className="mt-3 grid scroll-mt-4 gap-[2px] border-2 border-ink bg-ink lg:grid-cols-[1.3fr_1fr]"
      >
        <div className="bg-paper p-6 sm:p-8">
          <Label en="Letters to the editor" bn="যোগাযোগ" />
          <h2 className="mast mt-3 text-[clamp(3rem,8vw,6rem)] uppercase">Write in.</h2>
          <p className="mt-4 max-w-md text-[17px] leading-snug">
            Building something people should pay for, or need someone to own a
            product end to end? Send a letter.
          </p>
          <Link
            href={`mailto:${DATA.contact.email}`}
            className="mt-5 inline-block break-all font-mast text-[clamp(1.3rem,3vw,2rem)] font-bold underline decoration-sindoor decoration-[3px] underline-offset-[6px] hover:text-sindoor"
          >
            {DATA.contact.email}
          </Link>
        </div>
        <ul className="divide-y-2 divide-ink bg-paper">
          {Object.values(DATA.contact.social).map((s) => (
            <li key={s.name}>
              <Link
                href={s.url}
                {...ext}
                className="group flex items-center justify-between px-6 py-4 hover:bg-taxi"
              >
                <span className="font-mast text-2xl font-bold">{s.name}</span>
                <Arrow className="text-xl" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-3 grid gap-[2px] border-2 border-ink bg-ink md:grid-cols-[1fr_220px]">
        <div className="relative aspect-[1493/437] bg-ink">
          <Image
            src="/press/skyline.webp"
            alt="Woodcut of the Kolkata skyline at night, from the Victoria Memorial to the Howrah Bridge"
            fill
            sizes="(min-width: 768px) 1000px, 100vw"
            className="object-cover"
          />
        </div>
        <p className="label flex items-end bg-ink p-5 text-[13px] leading-[1.9] text-paper">
          Stay humble.
          <br />
          Stay hungry.
        </p>
      </footer>
      <p className="label mt-3 flex flex-wrap justify-between gap-2 text-[10.5px] opacity-70">
        <span>
          © {year} {DATA.name} · Printed in Kolkata
        </span>
        <span>Set in Roboto Serif, Newsreader, Courier Prime &amp; Tiro Bangla</span>
      </p>
    </main>
  );
}
