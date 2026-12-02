import { projects, personalInfo } from '../../data/portfolioData'
import Magnetic from '../ui/Magnetic'

function ProjectCard({ project }) {
  const imageRight = project.imageSide === 'right'

  const image = (
    <div className="relative flex min-h-[220px] flex-1 items-center justify-center overflow-hidden border-2 border-ink-border bg-white lg:min-h-[320px]">
      {project.image ? (
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      ) : (
        <span className="font-mono text-sm font-bold uppercase tracking-widest text-ink-border/30">
          {project.title}
        </span>
      )}
    </div>
  )

  const content = (
    <div className="flex flex-1 flex-col justify-between gap-6">
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-extrabold capitalize leading-none tracking-[-0.05em] text-black">
            {project.title}
          </h3>
          <span className="font-mono text-[18px] font-bold text-ink lg:text-[20px]">
            {project.number}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {project.role && (
            <span className="inline-flex items-center gap-2 bg-ink px-3 py-1 font-mono text-[12px] font-bold uppercase tracking-wide text-cream">
              <span className="text-orange">Role</span>
              {project.role}
            </span>
          )}
          {project.context && (
            <span className="inline-flex items-center gap-2 border-2 border-ink-border px-3 py-1 font-mono text-[12px] font-bold uppercase tracking-wide text-ink">
              {project.context.type}
              {project.context.org && (
                <span className="text-ink/60">· {project.context.org}</span>
              )}
            </span>
          )}
        </div>
        <p className="font-grotesk text-[clamp(1rem,2vw,1.25rem)] font-medium text-ink">
          {project.tagline}
        </p>
        <p className="font-grotesk text-[clamp(0.95rem,2vw,1.25rem)] font-normal leading-snug text-ink">
          {project.description}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-black px-4 py-1.5 font-grotesk text-[15px] text-ink lg:text-[18px]"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-6 font-grotesk text-[18px] font-bold text-ink lg:text-[20px]">
        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="underline transition-colors hover:text-orange">
          LIVE SITE
        </a>
        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="underline transition-colors hover:text-orange">
          GITHUB
        </a>
      </div>
    </div>
  )

  return (
    <div
      style={{ backgroundColor: project.color }}
      className="border-[2.5px] border-ink-border p-6 shadow-[14px_16px_0_var(--color-cream)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[16px_19px_0_var(--color-cream)] sm:p-8 lg:p-10"
    >
      <div
        className={`flex flex-col gap-8 lg:gap-10 ${
          imageRight ? 'lg:flex-row' : 'lg:flex-row-reverse'
        }`}
      >
        {content}
        {image}
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="work" className="blueprint-grid w-full px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto w-full max-w-[1320px]">
        <p className="font-mono text-[16px] font-bold uppercase tracking-wide text-orange lg:text-[22px]">
          01 — Work
        </p>
        <h2 className="font-display text-shadow-orange mt-3 text-[clamp(2.4rem,6vw,4rem)] font-extrabold capitalize leading-none tracking-[-0.05em] text-cream">
          Featured works
        </h2>

        <div className="mt-12 flex flex-col gap-14 lg:gap-16">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Magnetic
            href={personalInfo.socials.github}
            external
            className="border-2 border-cream bg-orange px-8 py-2.5 font-mono text-[18px] font-bold tracking-wide text-white lg:text-[22px]"
          >
            SEE MORE ON GITHUB
          </Magnetic>
        </div>
      </div>
    </section>
  )
}
