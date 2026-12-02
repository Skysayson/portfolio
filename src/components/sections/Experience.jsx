import { experience, education, personalInfo } from '../../data/portfolioData'
import Magnetic from '../ui/Magnetic'

function TimelineRow({ item, first }) {
  return (
    <div
      className={`flex flex-col gap-3 border-b-[2.5px] border-muted p-6 md:flex-row md:gap-12 ${
        first ? 'border-t-[2.5px]' : ''
      }`}
    >
      <p className="font-mono text-[18px] font-bold tracking-tight text-orange md:w-[200px] md:shrink-0 lg:text-[20px]">
        {item.period}
      </p>
      <div className="flex flex-1 flex-col gap-2.5">
        <h3 className="font-display text-[clamp(1.4rem,3vw,2rem)] font-extrabold capitalize leading-none tracking-[-0.05em] text-black">
          {item.role}
        </h3>
        <p className="font-mono text-[18px] font-bold tracking-tight text-orange lg:text-[20px]">
          {item.org}
        </p>
        <p className="font-grotesk text-[clamp(1rem,2vw,1.25rem)] font-normal leading-snug text-ink">
          {item.description}
        </p>
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="w-full bg-cream px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto w-full max-w-[1320px]">
        <p className="font-mono text-[16px] font-bold uppercase tracking-wide text-muted lg:text-[22px]">
          02 — Experience &amp; Education
        </p>
        <h2 className="font-display text-shadow-orange mt-3 text-[clamp(2.4rem,6vw,4rem)] font-extrabold capitalize leading-none tracking-[-0.05em] text-ink-border">
          Experience
        </h2>

        <div className="mt-10">
          {experience.map((item, i) => (
            <TimelineRow key={item.role} item={item} first={i === 0} />
          ))}
        </div>

        <h2 className="font-display text-shadow-orange mt-16 text-[clamp(2.4rem,6vw,4rem)] font-extrabold capitalize leading-none tracking-[-0.05em] text-ink-border">
          Education
        </h2>

        <div className="mt-10">
          {education.map((item) => (
            <TimelineRow key={item.role} item={item} first />
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Magnetic
            href={personalInfo.resumeUrl}
            className="bg-ink px-8 py-2.5 font-mono text-[18px] font-bold uppercase tracking-wide text-white lg:text-[22px]"
          >
            Download my resume
          </Magnetic>
        </div>
      </div>
    </section>
  )
}
