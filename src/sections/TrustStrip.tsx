import { ShieldCheck } from 'lucide-react'

import { sectors } from '@/content/site'

/** An endless row of sectors under the hero. */
export function TrustStrip() {
  const row = [...sectors, ...sectors]
  return (
    <section aria-label="القطاعات" className="relative -mt-2 overflow-hidden py-10">
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-page to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-page to-transparent" />
      <div className="animate-marquee flex w-max gap-4" dir="ltr">
        {row.map((sector, i) => (
          <span
            key={`${sector}-${i}`}
            className="flex items-center gap-2 rounded-full border border-navy-50 bg-white px-5 py-2.5 text-[0.95rem] font-semibold whitespace-nowrap text-navy-700 shadow-sm"
          >
            <ShieldCheck className="h-4 w-4 text-orange-500" />
            {sector}
          </span>
        ))}
      </div>
    </section>
  )
}
