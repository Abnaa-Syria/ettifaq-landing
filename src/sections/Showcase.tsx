import { AnimatePresence, motion, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { PhoneFrame } from '@/components/PhoneFrame'
import { screenImages } from '@/components/screens'
import { SectionHeading } from '@/components/SectionHeading'
import { screens } from '@/content/site'

const ROTATE_MS = 4500

/** One phone whose screen changes: by tab, or on its own while in view. */
export function Showcase() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { margin: '-30%' })

  useEffect(() => {
    if (!inView || paused) return
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % screens.length), ROTATE_MS)
    return () => window.clearTimeout(id)
  }, [index, inView, paused])

  const current = screens[index]
  return (
    <section id="screens" ref={ref} className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute top-1/2 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-navy-50 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="شاشات التطبيق"
          title="تصميم عربي بسيط.. وكل شيء في متناولك"
          body="جولة سريعة داخل اتفاق كما يظهر على جوالك."
        />

        <div
          className="grid items-center gap-12 lg:grid-cols-[1fr_auto_1fr]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <ul className="order-2 flex flex-wrap justify-center gap-3 lg:order-1 lg:flex-col lg:items-stretch">
            {screens.map((s, i) => {
              const active = i === index
              return (
                <li key={s.key}>
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    className={`relative w-full overflow-hidden rounded-2xl border px-5 py-4 text-start transition-all duration-300 ${
                      active
                        ? 'border-navy-500 bg-navy-500 text-white shadow-xl shadow-navy-500/25'
                        : 'border-navy-50 bg-white text-navy-700 hover:border-navy-100'
                    }`}
                  >
                    <span className="block font-bold">{s.label}</span>
                    <span className={`hidden text-sm lg:block ${active ? 'text-navy-100' : 'text-ink-soft'}`}>
                      {s.caption}
                    </span>
                    {active && !paused && inView && (
                      <motion.span
                        key={index}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: ROTATE_MS / 1000, ease: 'linear' }}
                        className="absolute bottom-0 right-0 left-0 h-1 origin-right bg-orange-500"
                      />
                    )}
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="order-1 mx-auto w-64 sm:w-72 lg:order-2">
            <PhoneFrame>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img
                  key={current.key}
                  src={screenImages[current.key]}
                  alt={`شاشة ${current.label} في تطبيق اتفاق`}
                  initial={{ opacity: 0, scale: 1.04, x: -30 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.97, x: 30 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                  draggable={false}
                />
              </AnimatePresence>
            </PhoneFrame>
          </div>

          <div className="order-3 hidden text-center lg:block lg:text-start">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.key}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
              >
                <span className="font-display text-7xl font-extrabold text-navy-100">{`0${index + 1}`}</span>
                <h3 className="mt-2 text-3xl font-extrabold text-navy-900">{current.label}</h3>
                <p className="mt-3 text-lg leading-relaxed text-ink-soft">{current.caption}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
