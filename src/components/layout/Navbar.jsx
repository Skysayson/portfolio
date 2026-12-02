import { useState, useEffect } from 'react'
import { personalInfo, navLinks } from '../../data/portfolioData'
import Magnetic from '../ui/Magnetic'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const linkProps = (link) =>
    link.external ? { target: '_blank', rel: 'noreferrer' } : {}

  return (
    <header className="sticky top-0 z-50 w-full border-b-[2.5px] border-orange bg-ink">
      <nav className="mx-auto flex h-[72px] w-full max-w-[1320px] items-center justify-between px-5 md:px-8 lg:h-[88px]">
        <a
          href="#home"
          className="font-mono text-[15px] font-bold uppercase tracking-[0.32em] text-orange sm:text-[18px] lg:text-[22px]"
        >
          {personalInfo.name}
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-7 lg:flex">
          <ul className="flex items-center gap-6 font-mono text-[18px] font-bold capitalize tracking-[0.08em] text-white">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...linkProps(link)}
                  className="relative transition-colors duration-200 hover:text-orange after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-orange after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Magnetic
            href={personalInfo.resumeUrl}
            max={6}
            className="border-[2.5px] border-white px-5 py-2 font-mono text-[18px] font-bold capitalize tracking-[0.08em] text-white hover:bg-white hover:text-ink"
          >
            Resume
          </Magnetic>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 flex-col items-center justify-center gap-[6px] lg:hidden"
        >
          <span
            className={`block h-[2.5px] w-7 bg-white transition-transform duration-300 ${
              open ? 'translate-y-[8.5px] rotate-45' : ''
            }`}
          />
          <span
            className={`block h-[2.5px] w-7 bg-white transition-opacity duration-200 ${
              open ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`block h-[2.5px] w-7 bg-white transition-transform duration-300 ${
              open ? '-translate-y-[8.5px] -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-ink transition-[max-height] duration-300 ease-out lg:hidden ${
          open ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <ul className="flex flex-col gap-1 px-5 py-4 font-mono text-[18px] font-bold capitalize tracking-[0.08em] text-white">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...linkProps(link)}
                onClick={() => setOpen(false)}
                className="block py-2 transition-colors hover:text-orange"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href={personalInfo.resumeUrl}
              onClick={() => setOpen(false)}
              className="inline-block border-[2.5px] border-white px-5 py-2 text-white"
            >
              Resume
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
