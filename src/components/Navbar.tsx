import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { nav } from '@/content/site'

/** Transparent over the dark hero, frosted white once the page scrolls. */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = scrolled || open
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? 'bg-white/85 shadow-[0_8px_30px_-12px_rgba(1,40,107,0.25)] backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#top" className="flex items-center" aria-label="اتفاق - الرئيسية">
          <img
            src={solid ? '/brand/logo-horizontal.png' : '/brand/logo-horizontal-white.png'}
            alt="اتفاق Ettifaq"
            className="h-10 w-auto sm:h-11"
          />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`rounded-full px-4 py-2 text-[0.95rem] font-semibold transition-colors ${
                  solid ? 'text-navy-700 hover:bg-navy-50' : 'text-white/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#download"
            className="hidden rounded-full bg-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-500/30 transition hover:-translate-y-0.5 hover:bg-orange-400 sm:inline-flex"
          >
            حمّل التطبيق
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`rounded-full p-2 lg:hidden ${solid ? 'text-navy-700' : 'text-white'}`}
            aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-navy-50 px-5 lg:hidden"
          >
            {[...nav, { id: 'download', label: 'حمّل التطبيق' }].map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="block border-b border-navy-50 py-4 font-semibold text-navy-700 last:border-0"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
