import { AnimatePresence, motion, useInView, type PanInfo } from 'motion/react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

import { PhoneFrame } from '@/components/PhoneFrame'
import { screenImages } from '@/components/screens'
import { SectionHeading } from '@/components/SectionHeading'
import { screens } from '@/content/site'

const ROTATE_MS = 4000
const ease = [0.22, 1, 0.36, 1] as const

/** Shortest signed distance from the active slide, wrapping around. */
function offsetOf(i: number, active: number, n: number) {
  let d = i - active
  if (d > n / 2) d -= n
  if (d < -n / 2) d += n
  return d
}

/** Where a phone sits for its distance from the centre (RTL: next is on the left). */
function placement(d: number) {
  const abs = Math.abs(d)
  if (abs > 2) return { x: `${-Math.sign(d) * 150}%`, scale: 0.55, rotateY: 0, opacity: 0, z: 0 }
  return {
    x: `${-d * 62}%`,
    scale: [1, 0.8, 0.64][abs],
    rotateY: d * 22,
    opacity: [1, 0.75, 0.35][abs],
    z: 10 - abs,
  }
}

/** A 3D carousel of app screens: autoplay, arrows, dots and swipe. */
export function Showcase() {
  const n = screens.length
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { margin: '-25%' })
  const running = playing && !hovered && inView

  const go = useCallback((step: number) => setActive((a) => (a + step + n) % n), [n])

  useEffect(() => {
    if (!running) return
    const id = window.setTimeout(() => go(1), ROTATE_MS)
    return () => window.clearTimeout(id)
  }, [active, running, go])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    // RTL: dragging to the right brings the next slide.
    if (info.offset.x > 60 || info.velocity.x > 400) go(1)
    else if (info.offset.x < -60 || info.velocity.x < -400) go(-1)
  }

  const current = screens[active]
  return (
    <section id="screens" ref={ref} className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-x-0 top-1/3 mx-auto h-[34rem] max-w-5xl rounded-full bg-gradient-to-l from-orange-100/50 via-navy-50 to-orange-100/50 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="شاشات التطبيق"
          title="جولة داخل اتفاق"
          body="تصميم عربي بسيط، وكل خطوة من المنشور حتى الاتفاق في متناول يدك."
        />

        <div
          className="relative"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          role="region"
          aria-roledescription="carousel"
          aria-label="شاشات تطبيق اتفاق"
        >
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={onDragEnd}
            className="relative mx-auto h-[30rem] cursor-grab touch-pan-y active:cursor-grabbing sm:h-[36rem]"
            style={{ perspective: 1400 }}
          >
            {screens.map((s, i) => {
              const d = offsetOf(i, active, n)
              const p = placement(d)
              return (
                <motion.button
                  key={s.key}
                  type="button"
                  onClick={() => d !== 0 && go(d)}
                  tabIndex={d === 0 ? 0 : -1}
                  aria-label={s.label}
                  aria-hidden={Math.abs(d) > 2}
                  initial={false}
                  animate={{ x: p.x, scale: p.scale, rotateY: p.rotateY, opacity: p.opacity }}
                  transition={{ duration: 0.7, ease }}
                  style={{ zIndex: p.z, transformStyle: 'preserve-3d' }}
                  className="absolute top-0 left-1/2 -ml-[7.5rem] w-60 sm:-ml-[8.75rem] sm:w-70"
                >
                  <PhoneFrame
                    src={screenImages[s.key]}
                    alt={`شاشة ${s.label} في تطبيق اتفاق`}
                    className={d === 0 ? '' : 'pointer-events-none'}
                  />
                  {d === 0 && (
                    <motion.span
                      layoutId="glow"
                      className="absolute -inset-6 -z-10 rounded-[3rem] bg-orange-500/15 blur-2xl"
                    />
                  )}
                </motion.button>
              )
            })}
          </motion.div>

          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="السابق"
            className="absolute top-1/2 right-0 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-navy-50 bg-white text-navy-500 shadow-lg transition hover:bg-navy-500 hover:text-white lg:right-8"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="التالي"
            className="absolute top-1/2 left-0 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-navy-50 bg-white text-navy-500 shadow-lg transition hover:bg-navy-500 hover:text-white lg:left-8"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        </div>

        <div className="mx-auto mt-10 max-w-xl text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.key}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              aria-live="polite"
            >
              <h3 className="text-2xl font-extrabold text-navy-900">{current.label}</h3>
              <p className="mt-2 text-lg text-ink-soft">{current.caption}</p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="flex items-center gap-2">
              {screens.map((s, i) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`الشاشة ${i + 1}: ${s.label}`}
                  aria-current={i === active}
                  className={`relative h-2.5 overflow-hidden rounded-full transition-all duration-500 ${
                    i === active ? 'w-10 bg-navy-100' : 'w-2.5 bg-navy-100 hover:bg-navy-200'
                  }`}
                >
                  {i === active && (
                    <motion.span
                      key={`${active}-${running}`}
                      initial={{ scaleX: running ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: running ? ROTATE_MS / 1000 : 0, ease: 'linear' }}
                      className="absolute inset-0 origin-right rounded-full bg-orange-500"
                    />
                  )}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPlaying((v) => !v)}
              aria-label={playing ? 'إيقاف التشغيل التلقائي' : 'تشغيل تلقائي'}
              className="grid h-9 w-9 place-items-center rounded-full bg-navy-50 text-navy-500 transition hover:bg-navy-100"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
