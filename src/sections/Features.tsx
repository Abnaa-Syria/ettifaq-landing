import { motion } from 'motion/react'
import { BadgeCheck, FileSignature, LayoutGrid, MessageCircle, Rocket, Star } from 'lucide-react'

import { PhoneFrame } from '@/components/PhoneFrame'
import { Reveal } from '@/components/Reveal'
import { screenImages } from '@/components/screens'
import { SectionHeading } from '@/components/SectionHeading'
import { features } from '@/content/site'

const icons = {
  market: LayoutGrid,
  contract: FileSignature,
  chat: MessageCircle,
  rating: Star,
  promote: Rocket,
  verified: BadgeCheck,
} as const

/** Bento grid: two large cards with live screens, four compact ones. */
export function Features() {
  const [market, contract, ...rest] = features
  return (
    <section id="features" className="relative overflow-hidden bg-navy-900 py-24 lg:py-32">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-orange-500/15 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          light
          eyebrow="المميزات"
          title="كل ما تحتاجه لتتفق بثقة"
          body="أدوات صُممت للتجارة الحقيقية: وضوح في الشروط، توثيق للاتفاق، وسمعة تُبنى مع كل صفقة."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {[market, contract].map((f, i) => {
            const Icon = icons[f.key as keyof typeof icons]
            return (
              <Reveal
                key={f.key}
                delay={i * 0.1}
                className={`group relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.03] p-8 ${
                  i === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="relative z-10 max-w-sm">
                  <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-orange-500 text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mb-3 text-2xl font-bold text-white">{f.title}</h3>
                  <p className="leading-relaxed text-navy-100">{f.body}</p>
                </div>
                <motion.div
                  initial={{ y: 60, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className={`pointer-events-none mt-8 flex justify-center gap-4 ${
                    i === 0 ? 'lg:absolute lg:-bottom-24 lg:left-10 lg:mt-0' : ''
                  }`}
                >
                  {i === 0 ? (
                    <>
                      <PhoneFrame src={screenImages.home} className="w-44 transition-transform duration-700 group-hover:-translate-y-3" />
                      <PhoneFrame src={screenImages.promo} className="mt-10 w-44 transition-transform duration-700 group-hover:-translate-y-5" />
                    </>
                  ) : (
                    <PhoneFrame src={screenImages.request} className="w-44 transition-transform duration-700 group-hover:-translate-y-3" />
                  )}
                </motion.div>
              </Reveal>
            )
          })}

          {rest.map((f, i) => {
            const Icon = icons[f.key as keyof typeof icons]
            return (
              <Reveal
                key={f.key}
                delay={0.1 + i * 0.1}
                className={`group rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 transition-colors duration-500 hover:border-orange-500/40 hover:bg-white/[0.07] ${
                  i === 3 ? 'lg:col-span-3 lg:flex lg:items-center lg:gap-8' : ''
                }`}
              >
                <span className="mb-5 grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-orange-400 transition-all duration-500 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white lg:mb-0">
                  <Icon className="h-6 w-6" />
                </span>
                <div className={i === 3 ? '' : 'lg:mt-5'}>
                  <h3 className="mb-2 text-xl font-bold text-white">{f.title}</h3>
                  <p className="leading-relaxed text-navy-100">{f.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
