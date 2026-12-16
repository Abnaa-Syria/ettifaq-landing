import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { ArrowUp, AtSign, Mail, MessageCircle, Phone } from 'lucide-react'

import { StoreButtons } from '@/components/StoreButtons'
import { nav, site } from '@/content/site'

const platform = [
  { href: '#how', label: 'انشر عرضك أو طلبك' },
  { href: '#features', label: 'العقود الإلكترونية' },
  { href: '#features', label: 'ترويج المنشورات' },
  { href: '#faq', label: 'الحسابات الموثّقة' },
]

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="mb-5 flex items-center gap-2 text-base font-bold text-white">
        <span className="h-4 w-1 rounded-full bg-orange-500" />
        {title}
      </h3>
      {children}
    </div>
  )
}

const linkClass =
  'group inline-flex items-center gap-2 text-navy-100 transition-colors duration-300 hover:text-white'

export function Footer() {
  const { email, phone, whatsapp, instagram, x } = site.contact
  const contacts = [
    email && { href: `mailto:${email}`, label: email, icon: Mail },
    phone && { href: `tel:${phone}`, label: phone, icon: Phone },
    whatsapp && { href: `https://wa.me/${whatsapp.replace(/\D/g, '')}`, label: 'واتساب', icon: MessageCircle },
    instagram && { href: instagram, label: 'إنستغرام', icon: AtSign },
    x && { href: x, label: 'X', icon: AtSign },
  ].filter(Boolean) as { href: string; label: string; icon: typeof Mail }[]
  const { builder } = site
  const credit = (
    <span className="font-bold text-white transition-colors group-hover:text-orange-400">
      {builder.name} <span className="font-medium text-navy-200">{builder.nameEn}</span>
    </span>
  )

  return (
    <footer className="relative overflow-hidden bg-navy-900 text-navy-100">
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div className="absolute -top-40 left-1/4 h-80 w-80 rounded-full bg-orange-500/10 blur-[110px]" />
      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-navy-600/40 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-5 pt-44 lg:px-8 lg:pt-48">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 pb-14 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
          <div className="col-span-2 lg:col-span-1">
            <img src="/brand/logo-horizontal-white.png" alt="اتفاق Ettifaq" className="h-12 w-auto" />
            <p className="mt-6 max-w-sm leading-relaxed">
              منصة تجارية كويتية تجمع العروض والطلبات في مكان واحد، وتوثّق كل اتفاق بعقد إلكتروني.
            </p>
            <p className="mt-4 font-bold text-orange-400">{site.tagline}</p>
          </div>

          <Column title="استكشف">
            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className={linkClass}>
                    <span className="h-1 w-1 rounded-full bg-navy-300 transition-all duration-300 group-hover:w-3 group-hover:bg-orange-500" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </Column>

          <Column title="المنصة">
            <ul className="space-y-3">
              {platform.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className={linkClass}>
                    <span className="h-1 w-1 rounded-full bg-navy-300 transition-all duration-300 group-hover:w-3 group-hover:bg-orange-500" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </Column>

          <div className="col-span-2 lg:col-span-1">
          <Column title="حمّل التطبيق">
            <p className="mb-5 text-sm leading-relaxed">قريباً على متجري آبل وجوجل بلاي.</p>
            <StoreButtons dark />
            {contacts.length > 0 && (
              <ul className="mt-7 space-y-3">
                {contacts.map(({ href, label, icon: Icon }) => (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noopener" className={linkClass}>
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/5 text-orange-400 transition group-hover:bg-orange-500 group-hover:text-white">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span dir="ltr">{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Column>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/10 py-7 text-sm sm:flex-row">
          <p>
            © {new Date().getFullYear()} <span className="font-bold text-white">اتفاق</span>. جميع الحقوق محفوظة.
          </p>
          <p className="flex items-center gap-2">
            <span>تصميم وتطوير</span>
            {builder.url ? (
              <a href={builder.url} target="_blank" rel="noopener" className="group">
                {credit}
              </a>
            ) : (
              <span className="group">{credit}</span>
            )}
          </p>
          <motion.a
            href="#top"
            whileHover={{ y: -3 }}
            aria-label="العودة إلى الأعلى"
            className="grid h-11 w-11 place-items-center rounded-full bg-orange-500 text-white shadow-lg shadow-orange-500/30"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.a>
        </div>
      </div>
    </footer>
  )
}
