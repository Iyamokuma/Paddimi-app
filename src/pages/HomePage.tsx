import { Hero } from '../components/home/Hero'
import { ProductPreview } from '../components/home/ProductPreview'
import { ServiceTicker } from '../components/home/ServiceTicker'
import { ScrollStatement } from '../components/home/ScrollStatement'
import { DownloadSection } from '../components/DownloadSection'
import { HowItWorks } from '../components/home/HowItWorks'
import { ServicesShowcase } from '../components/home/ServicesShowcase'
import { WhyPaddimi } from '../components/home/WhyPaddimi'
import { Faq } from '../components/home/Faq'
import { FinalCta } from '../components/home/FinalCta'

export function HomePage() {
  return (
    <>
      <Hero />
      <ProductPreview />
      <ServiceTicker />
      <ScrollStatement />
      <DownloadSection />
      <HowItWorks />
      <ServicesShowcase />
      <WhyPaddimi />
      <Faq />
      <FinalCta />
    </>
  )
}
