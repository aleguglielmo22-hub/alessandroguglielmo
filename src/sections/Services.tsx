import { useLang } from '../i18n'
import { products, services } from '../data/services'
import { SECTION } from '../lib/sections'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/SectionLabel'
import { IconArrowRight } from '../components/Icons'

export function Services() {
  const { t, tr } = useLang()

  return (
    <section id={SECTION.services} className="scroll-mt-24 bg-canvas py-24 md:py-32">
      <div className="shell">
        <div className="max-w-2xl">
          <Reveal>
            <SectionLabel>{t.services.label}</SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,6.2vw,4.15rem)] leading-[0.95] font-medium">
              {t.services.title}
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-muted">{t.services.subtitle}</p>
          </Reveal>
        </div>

        {/* Griglia 3 + 2 centrate su desktop, colonna singola su mobile */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 md:mt-16 md:grid-cols-6">
          {services.map((service, i) => (
            <Reveal
              key={service.id}
              delay={i * 70}
              className={`h-full md:col-span-2 ${i === 3 ? 'md:col-start-2' : ''}`}
            >
              <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-surface p-7 transition-all duration-400 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_50px_-30px_rgba(20,20,20,0.4)]">
                {/* Linea arancione laterale che cresce all'hover */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 bottom-7 left-0 w-[3px] origin-top scale-y-0 rounded-r bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
                />

                <span
                  aria-hidden="true"
                  className="block font-display text-[4.1rem] leading-none font-semibold tracking-tight text-accent/15 transition-colors duration-400 group-hover:text-accent/30"
                >
                  {service.number}
                </span>

                <h3 className="mt-4 font-display text-[1.55rem] font-semibold text-ink">
                  {tr(service.title)}
                </h3>

                <p className="mt-3.5 text-[15px] leading-relaxed text-muted">
                  {tr(service.description)}
                </p>

                {/* Prezzo: mostrato SOLO se valorizzato in src/data/services.ts */}
                {service.price && (
                  <p className="mt-5 font-display text-[1.2rem] font-semibold text-ink">
                    {tr(service.price)}
                  </p>
                )}

                {/* CTA della singola card: mostrata SOLO se valorizzata */}
                {service.cta && (
                  <a
                    href={`#${SECTION.contact}`}
                    className="mt-5 inline-flex min-h-[44px] items-center gap-2 font-body text-[14px] font-semibold text-accent transition-colors hover:text-accent-hover"
                  >
                    {tr(service.cta)}
                    <IconArrowRight className="size-4" />
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-14 flex justify-center">
            <a
              href={`#${SECTION.contact}`}
              className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-ink px-9 font-body text-[15px] font-semibold text-canvas transition-all duration-300 hover:bg-accent hover:shadow-[0_16px_34px_-14px_var(--color-accent)]"
            >
              {t.services.cta}
              <IconArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>

        {/* ── I miei progetti: AG Workspace · AG Studio · Club Hub ───── */}
        <div className="mt-24 border-t border-line pt-20 md:mt-32 md:pt-24">
          <div className="max-w-2xl">
            <Reveal>
              <SectionLabel>{t.services.productsLabel}</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h3 className="mt-6 font-display text-[clamp(2.1rem,5vw,3.2rem)] leading-[0.98] font-medium">
                {t.services.productsTitle}
              </h3>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-5 text-[1.0625rem] leading-relaxed text-muted">
                {t.services.productsSubtitle}
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {products.map((product, i) => (
              <Reveal key={product.id} delay={i * 90} className="h-full">
                <article
                  id={product.id}
                  className="group relative flex h-full scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-line bg-surface p-7 transition-all duration-400 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_50px_-30px_rgba(20,20,20,0.4)] md:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />

                  <p className="font-body text-[11px] font-semibold tracking-[0.18em] text-accent uppercase">
                    {tr(product.kind)}
                  </p>
                  <h4 className="mt-3 font-display text-[2rem] leading-none font-semibold text-ink">
                    {product.name}
                  </h4>
                  <p className="mt-3 font-display text-[1.15rem] leading-snug font-medium text-ink/70">
                    {tr(product.tagline)}
                  </p>

                  <p className="mt-5 text-[15px] leading-relaxed text-muted">
                    {tr(product.description)}
                  </p>

                  <ul className="mt-6 space-y-3.5">
                    {product.features.map((feature) => (
                      <li
                        key={feature.it}
                        className="relative pl-5 text-[14.5px] leading-relaxed text-ink/80"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute top-[0.62em] left-0 size-1.5 rounded-full bg-accent"
                        />
                        {tr(feature)}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-7">
                    <div className="rounded-xl border border-line bg-canvas/60 p-4">
                      <p className="font-body text-[11px] font-semibold tracking-[0.18em] text-muted uppercase">
                        {t.services.forWho}
                      </p>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-ink/80">
                        {tr(product.audience)}
                      </p>
                    </div>

                    <a
                      href={product.link ?? `#${SECTION.contact}`}
                      {...(product.link ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="mt-5 inline-flex min-h-[44px] items-center gap-2 font-body text-[14px] font-semibold text-accent transition-colors hover:text-accent-hover"
                    >
                      {t.services.productsCta}
                      <IconArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
