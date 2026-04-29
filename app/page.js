// /app/page.js — Home Page
import { siteSEO } from '@/utils/seoConfig'
import HeroSlider from '@/components/home/HeroSlider'
import Capabilities from '@/components/home/Capabilities'
import ExportStrip from '@/components/home/ExportStrip'
import Stats from '@/components/home/Stats'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import FeaturedPortfolio from '@/components/home/FeaturedPortfolio'
import VideoSection from '@/components/home/VideoSection'
import HomeCTA from '@/components/home/HomeCTA'

export const metadata = {
  title: siteSEO.defaultTitle,
  description: siteSEO.defaultDescription,
  openGraph: {
    title: siteSEO.defaultTitle,
    description: siteSEO.defaultDescription,
    url: siteSEO.baseUrl,
  },
}

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <Stats />
      <Capabilities />
      <WhyChooseUs />
      <ExportStrip />
      <FeaturedPortfolio />
      <VideoSection />
      <HomeCTA />
    </>
  )
}
