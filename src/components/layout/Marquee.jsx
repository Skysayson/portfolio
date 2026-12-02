import { marqueeItems } from '../../data/portfolioData'

export default function Marquee() {
  // Two identical tracks sit side by side; translating the row -50% loops seamlessly.
  const track = (
    <div className="flex shrink-0 items-center">
      {marqueeItems.map((item) => (
        <span
          key={item}
          className="flex items-center whitespace-nowrap px-6 font-mono text-[16px] font-bold uppercase tracking-wide text-ink lg:text-[20px]"
        >
          <span className="mr-6 text-ink/70">·</span>
          {item}
        </span>
      ))}
    </div>
  )

  return (
    <div className="group w-full overflow-hidden border-y-[2.5px] border-ink-border bg-orange py-3">
      <div className="animate-marquee flex w-max group-hover:[animation-play-state:paused]">
        {track}
        {track}
      </div>
    </div>
  )
}
