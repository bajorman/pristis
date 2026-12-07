import Image from "next/image";
import type { Content } from "../content/en";
import { asset, entryAnchor, paths, site } from "../site";
import ContactActions from "./ContactActions";
import Icon from "./Icon";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`text-xs font-bold uppercase tracking-[0.22em] ${light ? "text-copper-light" : "text-copper"}`}>
      {children}
    </p>
  );
}

function SectionTitle({ kicker, title, light = false }: { kicker: string; title: React.ReactNode; light?: boolean }) {
  return (
    <div className="mb-12 max-w-3xl">
      <Kicker light={light}>{kicker}</Kicker>
      <h2
        className={`mt-3 font-serif text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}

function Check() {
  return (
    <span className="mt-0.5 shrink-0 text-copper-light">
      <Icon name="check" className="size-5" />
    </span>
  );
}

type Entry = Content["entries"]["featured"][number];

// A main engagement in the Services section, opened by the client's question.
function EntryCard({ e, cta }: { e: Entry; cta: string }) {
  return (
    <div
      id={entryAnchor(e.id)}
      className="flex flex-col rounded-3xl bg-paper p-6 ring-copper ring-offset-4 ring-offset-stone target:ring-2 sm:p-7"
    >
      {e.q && <p className="font-serif text-lg italic leading-snug text-copper">{e.q}</p>}
      <div className="mt-5 flex items-center gap-3">
        <span className="shrink-0 text-copper">
          <Icon name={e.icon} className="size-6" />
        </span>
        <h3 className="font-serif text-2xl font-medium">{e.title}</h3>
      </div>
      <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-muted">{e.time}</p>
      <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{e.text}</p>
      <div className="mt-5 flex flex-col gap-2">
        {e.link && (
          <a
            href={asset(e.link.href)}
            data-track="Offer page"
            data-track-package={e.id}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-copper hover:text-ink"
          >
            {e.link.label} <Icon name="arrow" className="size-4" />
          </a>
        )}
        <a
          href="#contact"
          data-topic={e.title}
          data-track="Package enquiry"
          data-track-package={e.id}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-copper"
        >
          {cta} <Icon name="arrow" className="size-4" />
        </a>
      </div>
    </div>
  );
}

// One of the other services, as a compact row under "All services".
function ServiceRow({ e, cta }: { e: Entry; cta: string }) {
  return (
    <li id={entryAnchor(e.id)} className="py-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h4 className="font-serif text-lg font-medium">{e.title}</h4>
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-copper">{e.time}</span>
      </div>
      <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{e.text}</p>
      <a
        href="#contact"
        data-topic={e.title}
        data-track="Package enquiry"
        data-track-package={e.id}
        className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-copper"
      >
        {cta} <Icon name="arrow" className="size-4" />
      </a>
    </li>
  );
}

// The home page, rendered once per language from that language's copy.
export default function HomePage({ t }: { t: Content }) {
  const { hero, facts, industries, entries, cases, approach, steps, about, faq, contact, ui } = t;
  const other = t.locale === "en" ? "pl" : "en";

  return (
    <>
      <SiteHeader
        nav={t.nav}
        ui={ui}
        primary={hero.primary}
        switchHref={asset(paths[other].home)}
        switchLang={other}
      />
      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 md:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24">
            <div>
              <Kicker>{hero.eyebrow}</Kicker>
              <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                <span className="block">{hero.title}</span>
                <em className="mt-2 block font-normal text-copper">{hero.accent}</em>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">{hero.lead}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  data-track="Request call"
                  data-track-location="hero"
                  className="inline-flex items-center gap-2 rounded-full bg-copper px-6 py-3.5 font-semibold text-white transition hover:bg-ink"
                >
                  {hero.primary}
                  <Icon name="arrow" className="size-4" />
                </a>
                <a
                  href="#services"
                  className="rounded-full border border-ink/20 px-6 py-3.5 font-semibold transition hover:border-ink"
                >
                  {hero.secondary}
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
              {/* Copper block behind the portrait. */}
              <div aria-hidden="true" className="absolute -bottom-4 -right-4 left-10 top-16 rounded-[2rem] bg-copper" />
              <Image
                src={asset("/images/pawel-hero.jpg")}
                alt={ui.heroAlt}
                width={900}
                height={1214}
                preload
                sizes="(min-width: 1024px) 420px, 90vw"
                className="relative aspect-[4/5] w-full rounded-[2rem] object-cover object-top shadow-2xl shadow-ink/20"
              />
              <div className="absolute -left-3 bottom-8 rounded-2xl bg-paper px-5 py-4 shadow-xl shadow-ink/10 sm:-left-8">
                <p className="font-serif text-lg font-semibold leading-tight">{about.name}</p>
                <p className="text-sm text-muted">{ui.heroCaption}</p>
              </div>
            </div>
          </div>

          {/* The three main offers, each with who it is for and its result. */}
          <div className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-muted">{hero.entriesTitle}</p>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {hero.entries.map((e) => (
                <a
                  key={e.id}
                  href={
                    // The AI review has its own page; the others scroll to their card.
                    e.id === "ai-health-check" ? asset(paths[t.locale].review) : `#${entryAnchor(e.id)}`
                  }
                  data-track="Hero offer"
                  data-track-offer={e.id}
                  className="group flex items-start gap-3 rounded-2xl border border-line bg-white/50 p-5 transition hover:border-copper/60 hover:bg-white"
                >
                  <span className="mt-0.5 shrink-0 text-copper">
                    <Icon name={e.icon} className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">{e.note}</span>
                    <span className="mt-0.5 block font-serif text-xl font-medium text-ink group-hover:text-copper">
                      {e.offer}
                    </span>
                    <span className="mt-1.5 block text-sm text-ink/75">{e.result}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Facts strip */}
          <div className="border-y border-line">
            <dl className="mx-auto grid max-w-6xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4">
              {facts.map((f, i) => (
                <div
                  key={f.label}
                  className={`py-7 pr-4 ${i % 2 === 1 ? "pl-4 sm:pl-6" : ""} ${
                    i > 0 ? "lg:border-l lg:border-line lg:pl-6" : ""
                  } ${i % 2 === 1 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""}`}
                >
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <span className="block font-serif text-3xl font-semibold text-ink sm:text-4xl">{f.value}</span>
                    <span className="mt-1 block text-sm text-muted">{f.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Where the experience comes from */}
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-10 gap-y-3 px-4 py-8 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-muted">{ui.workedWith}</p>
            {industries.map((c) => (
              <span key={c} className="font-serif text-xl font-medium text-ink/55">
                {c}
              </span>
            ))}
          </div>
        </section>

        {/* Services: three main engagements, every other service folded below */}
        <section id="services" className="bg-stone/60">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <SectionTitle
              kicker={entries.kicker}
              title={
                <>
                  {`${entries.title} `}
                  <em className="text-copper">{entries.accent}</em>
                </>
              }
            />
            <p className="-mt-6 mb-10 max-w-3xl text-lg leading-relaxed text-muted">{entries.lead}</p>
            <div className="grid gap-4 lg:grid-cols-3">
              {entries.featured.map((e) => (
                <EntryCard key={e.id} e={e} cta={entries.cta} />
              ))}
            </div>
            <details className="group mt-10">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 border-b-2 border-ink pb-4 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block font-serif text-xl font-medium text-ink">
                    {entries.moreTitle} ({entries.groups.reduce((n, g) => n + g.items.length, 0)})
                  </span>
                  <span className="mt-1 block text-sm text-muted">{entries.moreNote}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-2xl leading-none text-copper transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="mt-6 grid gap-10 lg:grid-cols-2">
                {entries.groups.map((g) => (
                  <div key={g.title}>
                    <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-copper">{g.title}</h3>
                    <ul className="mt-2 divide-y divide-line">
                      {g.items.map((e) => (
                        <ServiceRow key={e.id} e={e} cta={entries.cta} />
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </details>
            <p className="mt-8 text-sm text-muted">{ui.timeNote}</p>
          </div>
        </section>

        {/* Own AI projects: evidence behind pillar 01 */}
        <section id="ai-work" className="grain bg-navy text-white">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <SectionTitle
              light
              kicker={cases.kicker}
              title={
                <>
                  {`${cases.title} `}
                  <em className="text-copper-light">{cases.accent}</em>
                </>
              }
            />
            <p className="-mt-6 mb-12 max-w-3xl text-lg leading-relaxed text-white/75">{cases.lead}</p>
            <div className="grid gap-6 lg:grid-cols-3">
              {cases.items.map((c) => (
                <article key={c.title} className="flex flex-col rounded-3xl border border-white/15 p-6 sm:p-7">
                  <span className="inline-flex self-start rounded-2xl bg-copper-light p-3 text-ink">
                    <Icon name={c.icon} />
                  </span>
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-copper-light">{c.tag}</p>
                  <h3 className="mt-2 font-serif text-2xl font-medium leading-tight">{c.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/75">{c.text}</p>
                  <ul className="mt-5 grid gap-2.5">
                    {c.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-[0.95rem] text-white/90">
                        <Check />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Approach: principles for AI and for teams, and results behind them */}
        <section id="approach" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <SectionTitle
            kicker={approach.kicker}
            title={
              <>
                {`${approach.title} `}
                <em className="text-copper">{approach.accent}</em>
              </>
            }
          />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {approach.items.map((p, i) => (
              <li key={p.title} className="flex flex-col rounded-3xl border border-line bg-white/50 p-6">
                <span className="font-serif text-lg text-copper">0{i + 1}</span>
                <h3 className="mt-3 font-serif text-xl font-medium leading-snug">{p.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
          <h3 className="mt-12 text-xs font-bold uppercase tracking-[0.22em] text-copper">{approach.recordTitle}</h3>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {approach.record.map((r) => (
              <li key={r} className="flex gap-3 text-ink/85">
                <span className="mt-0.5 shrink-0 text-copper">
                  <Icon name="check" className="size-5" />
                </span>
                {r}
              </li>
            ))}
          </ul>
        </section>

        {/* About */}
        <section id="about" className="grain bg-ink text-white">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="mx-auto w-full max-w-sm">
              <Image
                src={asset("/images/pawel-portret.jpg")}
                alt={about.name}
                width={800}
                height={800}
                sizes="(min-width: 1024px) 380px, 90vw"
                className="aspect-square w-full rounded-[2rem] object-cover"
              />
              <p className="mt-6 border-l-2 border-copper-light pl-4 text-sm italic leading-relaxed text-white/65">
                {about.nameNote}
              </p>
            </div>
            <div>
              <Kicker light>{about.kicker}</Kicker>
              <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight sm:text-5xl">{about.name}</h2>
              <p className="mt-2 text-white/60">{about.role}</p>
              {about.text.map((p) => (
                <p key={p} className="mt-6 text-lg leading-relaxed text-white/80">
                  {p}
                </p>
              ))}
              <h3 className="mt-10 text-xs font-bold uppercase tracking-[0.22em] text-copper-light">
                {about.credentialsTitle}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {about.credentials.map((c) => (
                  <li key={c} className="rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-white/85">
                    {c}
                  </li>
                ))}
              </ul>
              <h3 className="mt-8 text-xs font-bold uppercase tracking-[0.22em] text-copper-light">
                {about.booksTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">{about.books}</p>
              <a
                href={site.linkedin}
                data-track="LinkedIn"
                data-track-location="about"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-flex items-center gap-2 font-semibold text-copper-light hover:text-white"
              >
                {about.linkedin} <Icon name="arrow" className="size-4" />
              </a>
            </div>
          </div>
        </section>

        {/* How I work: four steps in one strip */}
        <section id="how-i-work" className="bg-stone/60">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <Kicker>{steps.kicker}</Kicker>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">{steps.title}</h2>
            <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.items.map((s, i) => (
                <li key={s.title} className="border-t-2 border-ink pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-lg text-copper">0{i + 1}</span>
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{s.when}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-medium">{s.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-muted">{steps.note}</p>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
          <SectionTitle kicker={faq.kicker} title={faq.title} />
          <div className="divide-y divide-line border-y border-line">
            {faq.items.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-2xl leading-none text-copper transition group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-3xl leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="px-4 pb-20 sm:px-6">
          <div className="grain mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-copper px-6 py-16 text-white sm:px-14 sm:py-20">
            <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <h2 className="font-serif text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
                  {contact.title}
                </h2>
                <p className="mt-6 max-w-xl text-lg text-white/85">{contact.text}</p>
              </div>
              <div className="flex flex-col gap-3">
                <ContactActions t={contact} />
                <a
                  href={site.linkedin}
                  data-track="LinkedIn"
                  data-track-location="contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/40 px-6 py-3.5 text-center font-semibold transition hover:bg-white/10"
                >
                  LinkedIn
                </a>
                <a
                  href={asset(paths[t.locale].privacy)}
                  className="text-center text-xs text-white/75 underline hover:text-white"
                >
                  {contact.privacy}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter t={t} />
    </>
  );
}
