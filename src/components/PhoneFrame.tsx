import type { ReactNode } from 'react'

/** A modern phone body around an app screen (390×844 → 9:19.5). */
export function PhoneFrame({
  src,
  alt,
  className = '',
  children,
}: {
  src?: string
  alt?: string
  className?: string
  children?: ReactNode
}) {
  return (
    <div
      className={`relative aspect-[390/844] rounded-[2.6rem] bg-gradient-to-b from-[#1c2433] to-[#0b0f17] p-[0.55rem] shadow-[0_40px_80px_-20px_rgba(1,19,43,0.55),inset_0_0_0_1px_rgba(255,255,255,0.08)] ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-white">
        {src ? (
          <img src={src} alt={alt ?? ''} className="h-full w-full object-cover object-top" draggable={false} />
        ) : (
          children
        )}
        <div className="absolute top-2 left-1/2 h-[1.35rem] w-[32%] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  )
}
