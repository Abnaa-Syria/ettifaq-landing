import type { ReactNode } from 'react'

import { site } from '@/content/site'

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden>
      <path d="M16.37 12.7c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.47.83-.72 0-1.82-.81-2.99-.79-1.54.02-2.96.9-3.75 2.27-1.6 2.78-.41 6.89 1.15 9.14.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.77.74 2.98.72 1.23-.02 2.01-1.12 2.76-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.39-.92-2.4-3.66ZM14.1 5.95c.63-.77 1.06-1.83.94-2.9-.91.04-2.02.61-2.67 1.37-.58.67-1.1 1.76-.96 2.8 1.02.08 2.06-.52 2.69-1.27Z" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
      <path fill="#34A853" d="M3.6 2.3c-.2.2-.3.6-.3 1v17.4c0 .4.1.8.3 1l9.7-9.7L3.6 2.3Z" />
      <path fill="#FBBC04" d="m16.5 15.2-3.2-3.2 3.2-3.2 3.7 2.1c1 .6 1 1.6 0 2.2l-3.7 2.1Z" />
      <path fill="#EA4335" d="M16.5 15.2 13.3 12l-9.7 9.7c.4.4 1 .4 1.7 0l11.2-6.5Z" />
      <path fill="#4285F4" d="M16.5 8.8 5.3 2.3c-.7-.4-1.3-.4-1.7 0l9.7 9.7 3.2-3.2Z" />
    </svg>
  )
}

function StoreButton({
  href,
  icon,
  top,
  name,
  dark,
}: {
  href: string | null
  icon: ReactNode
  top: string
  name: string
  dark: boolean
}) {
  const soon = href === null
  const base = dark
    ? 'bg-white text-navy-900 hover:bg-navy-50'
    : 'bg-navy-900 text-white hover:bg-navy-500'
  const content = (
    <>
      {icon}
      <span className="flex flex-col text-start leading-tight" dir="ltr">
        <span className="text-[0.68rem] opacity-70">{soon ? 'Coming soon on' : top}</span>
        <span className="text-base font-bold">{name}</span>
      </span>
      {soon && (
        <span className="absolute -top-2 -left-2 rounded-full bg-orange-500 px-2 py-0.5 text-[0.65rem] font-bold text-white">
          قريباً
        </span>
      )}
    </>
  )
  const cls = `relative inline-flex items-center gap-3 rounded-2xl px-5 py-3 transition-all duration-300 hover:-translate-y-0.5 ${base}`
  return soon ? (
    <span className={`${cls} cursor-default`} aria-label={`${name} قريباً`}>
      {content}
    </span>
  ) : (
    <a href={href} target="_blank" rel="noopener" className={cls}>
      {content}
    </a>
  )
}

export function StoreButtons({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <StoreButton href={site.stores.appStore} icon={<AppleIcon />} top="Download on the" name="App Store" dark={dark} />
      <StoreButton href={site.stores.googlePlay} icon={<PlayIcon />} top="Get it on" name="Google Play" dark={dark} />
    </div>
  )
}
