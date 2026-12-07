import type { Content } from "../content/en";
import { asset, paths, site } from "../site";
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

function H2({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2
      className={`font-serif text-3xl font-medium leading-tight tracking-tight sm:text-4xl ${
        light ? "text-white" : "text-ink"
      }`}
    >
      {children}
    </h2>
  );
}

// The AI system review page (/ai-review/ and /pl/przeglad-ai/): one offer,
// one call to action, for visitors from LinkedIn. Order: the problem, what
// you get, how it runs, a sample report as proof, then contact.
export default function ReviewPage({ t }: { t: Content }) {
  const r = t.review;
  const s = r.sample;
  const other = t.locale === "en" ? "pl" : "en";
  const home = paths[t.locale].home;
  // Menu entries jump to the home page sections from here.
  const nav = t.nav.map((n) => (n.href.startsWith("#") ? { ...n, href: `${home}${n.href}` } : n));

  return (
    <>
      <SiteHeader
        nav={nav}
        ui={t.ui}
        primary={r.primary}
        switchHref={asset(paths[other].review)}
        switchLang={other}
      />
      <main id="top" className="flex-1">
        {/* The problem and the promise */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 md:pt-20">
          <div className="max-w-3xl">
            <Kicker>{r.kicker}</Kicker>
            <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              <span className="block">{r.title}</span>
              <em className="mt-2 block font-normal text-copper">{r.accent}</em>
            </h1>
            <p className="mt-7 text-lg leading-relaxed text-muted">{r.lead}</p>
            <p className="mt-4 font-semibold text-ink">{r.forWhom}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#contact"
                data-track="Request call"
                data-track-location="review-hero"
                className="inline-flex items-center gap-2 rounded-full bg-copper px-6 py-3.5 font-semibold text-white transition hover:bg-ink"
              >
                {r.primary}
                <Icon name="arrow" className="size-4" />
              </a>
              <a
                href="#sample"
                data-track="Sample report"
                className="rounded-full border border-ink/20 px-6 py-3.5 font-semibold transition hover:border-ink"
              >
                {r.secondary}
              </a>
            </div>
          </div>
        </section>

        {/* What you get */}
        <section className="bg-stone/60">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <H2>{r.getTitle}</H2>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {r.get.map((g) => (
                <li key={g.title} className="flex gap-3 rounded-3xl bg-paper p-6">
                  <span className="mt-0.5 shrink-0 text-copper">
                    <Icon name="check" className="size-5" />
                  </span>
                  <span>
                    <span className="block font-serif text-xl font-medium">{g.title}</span>
                    <span className="mt-2 block text-[0.95rem] leading-relaxed text-muted">{g.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How the two weeks run, what is needed and what is not included */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <H2>{r.planTitle}</H2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {r.plan.map((p, i) => (
              <li key={p.title} className="border-t-2 border-ink pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-serif text-lg text-copper">0{i + 1}</span>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{p.when}</span>
                </div>
                <h3 className="mt-2 font-serif text-xl font-medium">{p.title}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-muted">{r.planNote}</p>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {[
              { title: r.needTitle, items: r.need, icon: "check" },
              { title: r.notTitle, items: r.not, icon: "close" },
            ].map((col) => (
              <div key={col.title} className="rounded-3xl border border-line p-6 sm:p-8">
                <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-copper">{col.title}</h3>
                <ul className="mt-4 grid gap-3">
                  {col.items.map((it) => (
                    <li key={it} className="flex gap-3 text-ink/85">
                      <span aria-hidden="true" className="mt-0.5 shrink-0 font-bold text-copper">
                        {col.icon === "check" ? "✓" : "–"}
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Sample report page: measured results from my own project */}
        <section id="sample" className="grain bg-navy text-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <Kicker light>{s.kicker}</Kicker>
            <div className="mt-3">
              <H2 light>{s.title}</H2>
            </div>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-white/70">{s.note}</p>

            {/* The report page itself, on paper */}
            <article className="mt-10 rounded-[2rem] bg-paper p-4 text-ink shadow-2xl shadow-black/30 sm:p-10">
              <p className="font-serif text-xl italic leading-snug text-copper sm:text-2xl">{s.question}</p>

              <h3 className="mt-8 text-xs font-bold uppercase tracking-[0.22em] text-muted">{s.tableTitle}</h3>
              <div className="mt-3">
                <table className="w-full border-collapse text-left text-sm sm:text-[0.95rem]">
                  <thead>
                    <tr className="border-b-2 border-ink">
                      {s.head.map((h, i) => (
                        <th key={i} scope="col" className="py-2.5 pr-2 font-semibold sm:pr-4">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.rows.map((row) => (
                      <tr key={row[0]} className="border-b border-line">
                        <th scope="row" className="py-2.5 pr-2 font-normal text-muted sm:pr-4">
                          {row[0]}
                        </th>
                        <td className="py-2.5 pr-2 font-semibold sm:pr-4">{row[1]}</td>
                        <td className="py-2.5 pr-2 font-semibold sm:pr-4">{row[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-sm text-muted">{s.rowsNote}</p>

              <h3 className="mt-8 text-xs font-bold uppercase tracking-[0.22em] text-muted">{s.timeTitle}</h3>
              <dl className="mt-3 grid gap-4 sm:grid-cols-2">
                {s.time.map(([label, value, how]) => (
                  <div key={label} className="rounded-2xl border border-line p-4">
                    <dt className="text-sm text-muted">{label}</dt>
                    <dd className="mt-1 font-serif text-2xl font-medium">{value}</dd>
                    <dd className="mt-1 text-sm leading-relaxed text-muted">{how}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl bg-copper/10 p-5">
                  <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-copper">{s.issueTitle}</h3>
                  <p className="mt-2 leading-relaxed">{s.issue}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.fixed}</p>
                </div>
                <div className="rounded-2xl bg-ink p-5 text-white">
                  <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-copper-light">{s.recTitle}</h3>
                  <p className="mt-2 leading-relaxed text-white/90">{s.rec}</p>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Contact: the mail already has the subject and three questions */}
        <section id="contact" className="px-4 py-20 sm:px-6">
          <div className="grain mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-copper px-6 py-16 text-white sm:px-14 sm:py-20">
            <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <h2 className="font-serif text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
                  {r.contact.title}
                </h2>
                <p className="mt-6 max-w-xl text-lg text-white/85">{r.contact.text}</p>
                <a
                  href={asset(`${home}#services`)}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white/85 underline hover:text-white"
                >
                  {r.back}
                </a>
              </div>
              <div className="flex flex-col gap-3">
                <ContactActions t={t.contact} preset={{ subject: r.contact.subject, body: r.contact.body }} />
                <a
                  href={site.linkedin}
                  data-track="LinkedIn"
                  data-track-location="review-contact"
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
                  {t.contact.privacy}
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
