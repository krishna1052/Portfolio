import { Menu, X } from 'lucide-react'
import { useScroll } from 'motion/react'
import * as m from 'motion/react-m'
import { useEffect, useRef } from 'react'
import { navigation, person } from '../content/person'
import { useActiveSection } from '../hooks/useActiveSection'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { ResumeLink } from './ui/ResumeLink'

const sectionIds = navigation.map(({ id }) => id)

export function Navigation() {
  const active = useActiveSection(sectionIds)
  const { scrollYProgress } = useScroll()
  const menuRef = useRef<HTMLDialogElement>(null)
  const wide = useMediaQuery('(min-width: 64rem)')

  useEffect(() => {
    if (wide) menuRef.current?.close()
  }, [wide])

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg">
      <nav aria-label="Main" className="shell flex h-16 items-center justify-between gap-6">
        <a href="#top" className="flex min-h-11 items-center font-medium tracking-tight">
          {person.shortName}
        </a>
        <ul className="hidden items-center gap-7 lg:flex">
          {navigation.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                className={`relative flex h-16 items-center text-[0.9375rem] transition-colors hover:text-text ${
                  active === id ? 'text-text' : 'text-muted'
                }`}
              >
                {label}
                <span
                  aria-hidden
                  className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent transition-transform duration-300 ${
                    active === id ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ResumeLink label="Resume" className="text-[0.9375rem]" />
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => menuRef.current?.showModal()}
            className="grid size-11 place-items-center lg:hidden"
          >
            <Menu aria-hidden size={22} />
          </button>
        </div>
      </nav>
      <m.div
        aria-hidden
        className="absolute inset-x-0 -bottom-px h-px origin-left bg-muted"
        style={{ scaleX: scrollYProgress }}
      />

      <dialog ref={menuRef} aria-label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none bg-bg text-text">
        <div className="shell flex h-16 items-center justify-between">
          <span className="font-medium tracking-tight">{person.shortName}</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => menuRef.current?.close()}
            className="grid size-11 place-items-center"
          >
            <X aria-hidden size={22} />
          </button>
        </div>
        <ul className="shell mt-6">
          {navigation.map(({ id, label }) => (
            <li key={id} className="border-b border-line">
              <a
                href={`#${id}`}
                onClick={() => menuRef.current?.close()}
                aria-current={active === id ? 'location' : undefined}
                className={`flex min-h-16 items-center text-3xl font-medium tracking-tight ${
                  active === id ? 'text-accent' : ''
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </dialog>
    </header>
  )
}
