import { aboutBio, skillGroups } from '../../data/portfolioData'

export default function About() {
  return (
    <section id="about" className="w-full bg-ink px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-stretch gap-10 lg:grid-cols-2 lg:gap-12">
        {/* Left — yellow about card */}
        <div className="relative h-full border-[2.5px] border-ink-border bg-card-yellow p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
            {/* Photo placeholder with hard offset + orange disc */}
            <div className="relative shrink-0">
              <span className="absolute -bottom-6 -left-6 h-28 w-28 rounded-full bg-orange" aria-hidden />
              <div className="relative h-[220px] w-[180px] overflow-hidden border-2 border-ink-border bg-white shadow-[12px_14px_0_var(--color-ink-border)]">
                <img
                  src="/jonaz.jpg"
                  alt="Jonaz Sayson"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="relative flex flex-col gap-4">
              <h2 className="font-display text-shadow-orange text-[clamp(2.4rem,7vw,4rem)] font-extrabold capitalize leading-none tracking-[-0.05em] text-ink-border">
                About me
              </h2>
              {aboutBio.map((para) => (
                <p
                  key={para.slice(0, 24)}
                  className="font-grotesk text-[clamp(1rem,2vw,1.25rem)] font-normal leading-snug text-ink"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Right — skill cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="flex h-full flex-col gap-3 border-[2.5px] border-cream p-6 transition-colors duration-300 hover:bg-cream/[0.04]"
            >
              <h3 className="font-display text-[clamp(1.4rem,3vw,2rem)] font-extrabold capitalize leading-none tracking-[-0.05em] text-white">
                {group.title}
              </h3>
              <p className="font-grotesk text-[clamp(1.05rem,2vw,1.5rem)] font-medium leading-snug text-muted-cream">
                {group.items}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
