import { motion } from 'motion/react'

import { PhoneFrame } from '@/components/PhoneFrame'
import { Reveal } from '@/components/Reveal'
import { screenImages } from '@/components/screens'
import { StoreButtons } from '@/components/StoreButtons'
import { site } from '@/content/site'

export function DownloadCta() {
  return (
    <section id="download" className="relative z-10 -mb-32 px-5 lg:px-8">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-navy-500 via-navy-700 to-navy-900 px-8 py-16 lg:px-16 lg:py-20">
        <div className="bg-grid absolute inset-0" />
        <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-orange-500/30 blur-[100px]" />
        <div className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="text-center lg:text-start">
            <img src="/brand/logo-icon-white.png" alt="" className="mx-auto mb-6 h-16 w-auto lg:mx-0" />
            <h2 className="font-display text-3xl leading-tight font-extrabold text-white sm:text-4xl lg:text-5xl">
              اتفاقك القادم يبدأ من هنا
            </h2>
            <p className="mt-5 text-lg text-navy-100">
              حمّل التطبيق وابدأ بنشر عرضك أو طلبك اليوم. <span className="font-bold text-orange-400">{site.tagline}</span>
            </p>
            <div className="mt-10 flex justify-center lg:justify-start">
              <StoreButtons dark />
            </div>
          </div>
          <div className="relative mx-auto h-[22rem] w-full max-w-sm">
            <motion.div
              initial={{ y: 80, rotate: -6, opacity: 0 }}
              whileInView={{ y: 0, rotate: -6, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-6 right-4 w-44"
            >
              <PhoneFrame src={screenImages.profile} alt="" />
            </motion.div>
            <motion.div
              initial={{ y: 120, rotate: 6, opacity: 0 }}
              whileInView={{ y: 0, rotate: 6, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-0 left-4 w-44"
            >
              <PhoneFrame src={screenImages.chat} alt="" />
            </motion.div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
