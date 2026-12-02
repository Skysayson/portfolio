import { personalInfo } from '../../data/portfolioData'
import Magnetic from '../ui/Magnetic'

export default function Contact() {
  const year = 2026

  return (
    <section id="contact" className="w-full bg-ink px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto w-full max-w-[1320px]">
        <h2 className="font-display text-shadow-orange text-[clamp(2.6rem,8vw,4.5rem)] font-extrabold capitalize leading-[1.02] tracking-[-0.05em] text-cream">
          Let’s work together.
        </h2>

        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4 font-mono text-[16px] font-bold tracking-wide text-white lg:text-[22px]">
          <a href={`mailto:${personalInfo.email}`} className="transition-colors hover:text-orange">
            {personalInfo.email}
          </a>
          <a
            href={personalInfo.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="capitalize underline transition-colors hover:text-orange"
          >
            LinkedIn
          </a>
          <a
            href={personalInfo.socials.github}
            target="_blank"
            rel="noreferrer"
            className="capitalize underline transition-colors hover:text-orange"
          >
            GitHub
          </a>
          <span className="capitalize text-white">{personalInfo.location}</span>
        </div>

        <div className="mt-10 flex flex-col flex-wrap gap-5 sm:flex-row sm:items-center sm:gap-8">
          <Magnetic
            href={`mailto:${personalInfo.email}`}
            className="flex items-center justify-center bg-orange px-6 py-2.5 font-mono text-[18px] font-bold tracking-wide text-white lg:text-[22px]"
          >
            SEND ME A MESSAGE
          </Magnetic>
          <Magnetic
            href={personalInfo.resumeUrl}
            className="flex items-center justify-center border-[3px] border-cream px-6 py-2.5 font-mono text-[18px] font-bold tracking-wide text-cream hover:bg-cream hover:text-ink sm:min-w-[260px] lg:text-[22px]"
          >
            DOWNLOAD RESUME
          </Magnetic>
        </div>

        <p className="mt-12 font-grotesk text-[clamp(1rem,2vw,1.5rem)] font-medium text-muted">
          © {year} Jonaz Sayson
        </p>
      </div>
    </section>
  )
}
