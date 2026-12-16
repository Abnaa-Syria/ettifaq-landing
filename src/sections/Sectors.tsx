import { motion } from 'motion/react'
import { CheckCircle2 } from 'lucide-react'

import sectorsArt from '@/assets/art/onboarding_2_illustration.webp'
import { Reveal } from '@/components/Reveal'
import { audiences } from '@/content/site'

/** "For every sector" art, then who the app serves. */
export function Sectors() {
  return (
    <section id="sectors" className="relative bg-gradient-to-b from-page to-navy-50/60 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-1.5 text-sm font-bold text-orange-500">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            لكل القطاعات
          </span>
          <h2 className="font-display text-3xl leading-tight font-extrabold text-navy-900 sm:text-4xl lg:text-[2.75rem]">
            من العقارات إلى الأغذية..
            <br />
            سوقك كله في تطبيق واحد
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            فئات وتصنيفات فرعية تغطي التجارة في الكويت، وكل منشور يصل لمن يهمه الأمر.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {audiences.map((a, i) => (
              <Reveal
                key={a.title}
                delay={0.15 * i}
                className="rounded-3xl border border-navy-50 bg-white p-6 shadow-[0_10px_40px_-20px_rgba(1,40,107,0.25)]"
              >
                <h3 className="mb-4 text-lg font-bold text-navy-900">{a.title}</h3>
                <ul className="space-y-3">
                  {a.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-[0.95rem] leading-relaxed text-ink-soft">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="absolute inset-10 rounded-full bg-orange-500/10 blur-3xl" />
          <motion.img
            src={sectorsArt}
            alt="قطاعات تطبيق اتفاق: العقارات والمقاولات والسيارات والأغذية وغيرها"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="relative mx-auto w-full max-w-lg drop-shadow-2xl"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  )
}
