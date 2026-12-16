import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { DownloadCta } from '@/sections/DownloadCta'
import { Faq } from '@/sections/Faq'
import { Features } from '@/sections/Features'
import { Hero } from '@/sections/Hero'
import { HowItWorks } from '@/sections/HowItWorks'
import { Sectors } from '@/sections/Sectors'
import { Showcase } from '@/sections/Showcase'
import { TrustStrip } from '@/sections/TrustStrip'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <HowItWorks />
        <Features />
        <Showcase />
        <Sectors />
        <Faq />
        <DownloadCta />
      </main>
      <Footer />
    </>
  )
}
