import { motion, useScroll, useTransform } from 'motion/react'
import { BadgeCheck, FileSignature, Star, Tag } from 'lucide-react'
import { useRef, type ReactNode } from 'react'

import { PhoneFrame } from '@/components/PhoneFrame'
import { screenImages } from '@/components/screens'
import { StoreButtons } from '@/components/StoreButtons'
import { site } from '@/content/site'

const ease = [0.22, 1, 0.36, 1] as const

/** A small glass card floating around the phones. */
function FloatingCard({
  className,
  delay,
  icon,
  title,
  sub,
}: {
  className: string
  delay: number
  icon: ReactNode
  title: string
  sub: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease }}
      className={`absolute z-20 hidden sm:block ${className}`}
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay }}
        className="flex items-center gap-3 rounded-2xl border border-white/60 bg-white/90 px-4 py-3 shadow-[0_20px_50px_-15px_rgba(1,19,43,0.5)] backdrop-blur-md"
      >
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-50 text-orange-500">{icon}</span>
        <span className="flex flex-col">
          <span className="text-sm font-bold text-navy-900">{title}</span>
          <span className="text-xs text-ink-soft">{sub}</span>
        </span>
      </motion.div>
    </motion.div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const phonesY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.3])

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-navy-900 via-navy-500 to-navy-700 pt-32 pb-24 lg:pt-40 lg:pb-32"
    >
      <div className="bg-grid absolute inset-0" />
      <motion.div
        style={{ scale: glowScale }}
        className="absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-orange-500/25 blur-[120px]"
      />
      <div className="absolute -right-32 bottom-0 h-[30rem] w-[30rem] rounded-full bg-navy-600/60 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">
        <div className="text-center lg:text-start">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
            </span>
            منصة تجارية كويتية
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="font-display text-4xl leading-[1.25] font-extrabold text-white sm:text-5xl lg:text-6xl"
          >
            العروض والطلبات
            <br />
            في مكان واحد..
            <br />
            <span className="text-gradient">والاتفاق موثّق</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease }}
            className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-navy-50/90 lg:mx-0"
          >
            انشر عرضك أو طلبك، استقبل العروض من الطرف الآخر، تفاوض بوضوح، واتفق بعقد إلكتروني موثّق.
            <span className="mt-2 block font-bold text-orange-400">{site.tagline}</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease }}
            className="mt-10 flex flex-col items-center gap-6 lg:items-start"
          >
            <StoreButtons dark />
            <a href="#how" className="text-sm font-semibold text-white/75 underline-offset-4 hover:text-white hover:underline">
              اكتشف كيف يعمل اتفاق ←
            </a>
          </motion.div>
        </div>

        <motion.div style={{ y: phonesY }} className="relative mx-auto h-[34rem] w-full max-w-[34rem] sm:h-[38rem]">
          <motion.div
            initial={{ opacity: 0, x: -60, rotate: -14 }}
            animate={{ opacity: 1, x: 0, rotate: -9 }}
            transition={{ duration: 1.1, delay: 0.35, ease }}
            className="absolute top-14 left-0 w-[42%] sm:left-2"
          >
            <PhoneFrame src={screenImages.details} alt="تفاصيل منشور في تطبيق اتفاق" className="opacity-90" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 60, rotate: 14 }}
            animate={{ opacity: 1, x: 0, rotate: 9 }}
            transition={{ duration: 1.1, delay: 0.45, ease }}
            className="absolute top-14 right-0 w-[42%] sm:right-2"
          >
            <PhoneFrame src={screenImages.agreement} alt="تفاصيل اتفاق في تطبيق اتفاق" className="opacity-90" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.2, ease }}
            className="absolute top-0 left-1/2 z-10 w-[50%] -translate-x-1/2"
          >
            <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
              <PhoneFrame src={screenImages.home} alt="الصفحة الرئيسية في تطبيق اتفاق" />
            </motion.div>
          </motion.div>

          <FloatingCard
            className="top-24 -right-4 lg:-right-10"
            delay={0.9}
            icon={<Tag className="h-5 w-5" />}
            title="عرض جديد O-156"
            sub="وصل على طلبك الآن"
          />
          <FloatingCard
            className="bottom-28 -left-4 lg:-left-12"
            delay={1.1}
            icon={<FileSignature className="h-5 w-5" />}
            title="تم توقيع العقد"
            sub="اتفاق O-156-R-245"
          />
          <FloatingCard
            className="-right-2 bottom-6 lg:-right-6"
            delay={1.3}
            icon={<Star className="h-5 w-5 fill-current" />}
            title="تقييم 5.0"
            sub="بعد إتمام الاتفاق"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.5, ease }}
            className="absolute top-2 -left-2 z-20 hidden items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-sm font-bold text-white shadow-xl shadow-orange-500/40 sm:flex"
          >
            <BadgeCheck className="h-4 w-4" />
            حساب موثّق
          </motion.div>
        </motion.div>
      </div>

      <svg className="absolute -bottom-px left-0 w-full text-page" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d="M0 80h1440V30c-240 40-480 50-720 30S240 10 0 40v40Z" />
      </svg>
    </section>
  )
}
