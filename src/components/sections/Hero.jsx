import { personalInfo, heroStats } from '../../data/portfolioData'
import Magnetic from '../ui/Magnetic'

export default function Hero() {
  return (
    <section id="home" className="w-full">
      {/* Hero card on blueprint backdrop */}
      <div className="blueprint-grid relative w-full px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="relative mx-auto w-full max-w-[1120px] border-[2.5px] border-ink-border bg-cream px-6 py-10 shadow-[10px_10px_0_var(--color-orange)] sm:px-10 sm:py-12 sm:shadow-[16px_16px_0_var(--color-orange)] lg:px-12 lg:py-14">
          <p className="font-mono text-[13px] font-bold uppercase tracking-[0.12em] text-orange sm:text-[16px] lg:text-[22px]">
            {personalInfo.role} · {personalInfo.location}
          </p>

          <h1 className="font-display mt-4 text-[clamp(2.6rem,8vw,5.1rem)] font-extrabold capitalize leading-[0.98] tracking-[-0.045em] text-ink">
            I build products people use, start to{' '}
            <span className="text-orange">finish</span>.
          </h1>

          <p className="font-grotesk mt-6 max-w-[720px] text-[clamp(1rem,2.4vw,1.5rem)] font-medium leading-snug text-muted">
            Full-stack developer working across React, Next.js, and Node. I’ve
            shipped a marketplace as the sole engineer, built offline-first apps,
            and handled everything in between.
          </p>

          <div className="mt-9 flex flex-col flex-wrap gap-4 sm:flex-row sm:items-center sm:gap-5 lg:gap-8">
            <Magnetic
              href="#work"
              className="flex items-center justify-center bg-ink px-6 py-3 font-mono text-[16px] font-bold tracking-wide text-white sm:min-w-[220px] lg:text-[22px]"
            >
              VIEW MY WORK
            </Magnetic>
            <Magnetic
              href="#contact"
              className="flex items-center justify-center bg-orange px-6 py-3 font-mono text-[16px] font-bold tracking-wide text-white sm:min-w-[220px] lg:text-[22px]"
            >
              WORK WITH ME
            </Magnetic>
            <Magnetic
              href={personalInfo.resumeUrl}
              className="flex items-center justify-center border-[3px] border-ink-border px-6 py-3 font-mono text-[16px] font-bold tracking-wide text-ink-border hover:bg-ink-border hover:text-cream sm:min-w-[260px] lg:text-[22px]"
            >
              DOWNLOAD RESUME
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="w-full border-y-[2.5px] border-muted bg-cream">
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 divide-y-[2.5px] divide-muted md:grid-cols-3 md:divide-x-[2.5px] md:divide-y-0">
          {heroStats.map((stat) => (
            <div
              key={stat.value}
              className="flex flex-col items-center gap-2 px-8 py-10 text-center"
            >
              <p className="font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold tracking-[-0.05em] text-ink">
                {stat.value}
              </p>
              <p className="font-grotesk max-w-[320px] text-[clamp(1rem,2vw,1.5rem)] font-medium leading-snug text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
