import { useEffect, useRef, useState } from 'react'
import { PixelButton, PixelIcon, TitleBar } from '../../components'
import { SECTIONS, SECTION_IDS, filePath } from '../../config/sections'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useDialog } from '../../hooks/useDialog'
import { assetUrl } from '../../lib/assets'
import profile from '../../data/profile.json'

export default function Navbar() {
  const active = useActiveSection(SECTION_IDS)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const drawerRef = useRef(null)
  useDialog(drawerRef, open, () => setOpen(false))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the drawer if the viewport grows to the desktop layout.
  useEffect(() => {
    if (!open) return
    const mq = window.matchMedia('(min-width: 768px)')
    const onMq = (e) => e.matches && setOpen(false)
    mq.addEventListener('change', onMq)
    return () => mq.removeEventListener('change', onMq)
  }, [open])

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-6xl items-center gap-3 rounded-[8px] border-[1.5px] border-ink bg-surface/95 px-2.5 py-2 backdrop-blur transition-shadow ${
          scrolled ? 'shadow-pixel' : 'shadow-pixel-sm'
        }`}
      >
        <a href="#home" className="flex items-center gap-2.5" aria-label={`${profile.name} — home`}>
          <img
            src={assetUrl(profile.photo ?? profile.avatar)}
            alt=""
            width="36"
            height="36"
            className="object-cover object-top size-9 rounded-[6px] border-[1.5px] border-ink bg-cream"
          />
          <span className="hidden flex-col leading-none whitespace-nowrap sm:flex md:hidden lg:flex">
            <span className="text-[15px] font-semibold">{profile.name}</span>
            <span className="mt-0.5 font-mono text-[11px] text-ink-soft">{profile.title}</span>
          </span>
        </a>

        <ul className="ml-auto hidden items-center gap-1 md:flex">
          {SECTIONS.map((link) => {
            const isActive = active === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`flex items-center gap-1.5 rounded-[6px] border-[1.5px] px-2.5 py-1 font-mono text-[13px] font-medium transition-colors ${
                    isActive ? 'border-ink bg-folder' : 'border-transparent hover:border-ink hover:bg-cream'
                  }`}
                >
                  {isActive && <span aria-hidden className="text-terracotta">~/</span>}
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <PixelButton
          iconOnly
          size="sm"
          icon={open ? 'close' : 'menu'}
          iconSize={open ? 14 : 12}
          className="ml-auto md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-drawer"
          onClick={() => setOpen((v) => !v)}
        />
      </nav>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 bg-ink/35 transition-opacity md:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <aside
        ref={drawerRef}
        id="mobile-drawer"
        role="dialog"
        aria-modal={open}
        aria-label="Mobile menu"
        tabIndex={-1}
        inert={!open}
        className={`fixed top-0 right-0 z-50 flex h-full w-72 max-w-[85vw] flex-col border-l-[1.5px] border-ink bg-surface outline-none transition-transform duration-200 md:hidden ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <TitleBar path={filePath('menu')} onClose={() => setOpen(false)} closeLabel="Close menu" />
        <ul className="flex flex-col gap-2 p-4">
          {SECTIONS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-[6px] border-[1.5px] border-ink px-3 py-2.5 font-mono text-[14px] ${
                  active === link.id ? 'bg-folder shadow-pixel-sm' : 'bg-cream'
                }`}
              >
                <PixelIcon name={link.icon} size={16} />
                {link.label}
                {active === link.id && <span aria-hidden className="ml-auto text-terracotta">◂</span>}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-auto border-t-[1.5px] border-dashed border-ink/30 p-4 font-mono text-[11px] text-ink-soft">
          PRESS ESC TO CLOSE
        </p>
      </aside>
    </header>
  )
}
