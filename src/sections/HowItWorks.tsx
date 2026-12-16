import { motion } from 'motion/react'
import { FileCheck2, Megaphone, MessagesSquare, Inbox } from 'lucide-react'

import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { steps } from '@/content/site'

const icons = [Megaphone, Inbox, MessagesSquare, FileCheck2]

export function HowItWorks() {
  return (
    <section id="how" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="كيف يعمل"
          title="من المنشور إلى الاتفاق في أربع خطوات"
          body="رحلة واضحة من أول منشور حتى عقد موقّع من الطرفين، وكل خطوة لها رقم وسجل."
        />

        <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-12 right-[12%] left-[12%] hidden h-0.5 origin-right bg-gradient-to-l from-orange-500 via-navy-300 to-navy-500 lg:block"
          />
          {steps.map((step, i) => {
            const Icon = icons[i]
            return (
              <Reveal key={step.title} delay={i * 0.15} className="group relative">
                <div className="relative h-full rounded-3xl border border-navy-50 bg-white p-7 shadow-[0_10px_40px_-20px_rgba(1,40,107,0.25)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-25px_rgba(1,40,107,0.35)]">
                  <div className="relative z-10 mb-6 flex items-center justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy-500 text-white shadow-lg shadow-navy-500/30 transition-colors duration-500 group-hover:bg-orange-500 group-hover:shadow-orange-500/30">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-display text-5xl font-extrabold text-navy-50">{`0${i + 1}`}</span>
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-navy-900">{step.title}</h3>
                  <p className="leading-relaxed text-ink-soft">{step.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
