import { AtSign, Mail, MessageCircle, Phone } from 'lucide-react'

import { nav, site } from '@/content/site'

export function Footer() {
  const { email, phone, whatsapp, instagram, x } = site.contact
  const contacts = [
    email && { href: `mailto:${email}`, label: email, icon: Mail },
    phone && { href: `tel:${phone}`, label: phone, icon: Phone },
    whatsapp && { href: `https://wa.me/${whatsapp.replace(/\D/g, '')}`, label: 'واتساب', icon: MessageCircle },
    instagram && { href: instagram, label: 'إنستغرام', icon: AtSign },
    x && { href: x, label: 'X', icon: AtSign },
  ].filter(Boolean) as { href: string; label: string; icon: typeof Mail }[]

  return (
    <footer className="border-t border-navy-50 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
        <div>
          <img src="/brand/logo-horizontal.png" alt="اتفاق Ettifaq" className="h-11 w-auto" />
          <p className="mt-5 max-w-sm leading-relaxed text-ink-soft">
            منصة تجارية تجمع العروض والطلبات في مكان واحد، وتوثّق كل اتفاق بعقد إلكتروني.
          </p>
        </div>
        <div>
          <h3 className="mb-4 font-bold text-navy-900">روابط سريعة</h3>
          <ul className="space-y-2.5">
            {nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-ink-soft transition-colors hover:text-orange-500">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {contacts.length > 0 && (
          <div>
            <h3 className="mb-4 font-bold text-navy-900">تواصل معنا</h3>
            <ul className="space-y-2.5">
              {contacts.map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-ink-soft hover:text-orange-500">
                    <Icon className="h-4 w-4" />
                    <span dir="ltr">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="border-t border-navy-50 py-6 text-center text-sm text-ink-soft">
        © {new Date().getFullYear()} اتفاق Ettifaq. جميع الحقوق محفوظة.
      </div>
    </footer>
  )
}
