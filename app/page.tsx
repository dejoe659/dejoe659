import { Hero } from '@/components/home/hero'
import { Overview } from '@/components/home/overview'
import { ServicesGrid } from '@/components/home/services-grid'
import { WhyChoose } from '@/components/home/why-choose'
import { PortfolioPreview } from '@/components/home/portfolio-preview'
import { Testimonials } from '@/components/home/testimonials'
import { ContactCta } from '@/components/contact-cta'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Overview />
      <ServicesGrid />
      <WhyChoose />
      <PortfolioPreview />
      <Testimonials />
      <ContactCta />
    </main>
  )
}
