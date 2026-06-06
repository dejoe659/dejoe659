import { ArrowRight, Sparkles } from 'lucide-react'
import { ButtonLink } from '@/components/button-link'
import { AuroraBackground } from '@/components/aurora-background'

const stats = [
  { value: '120+', label: 'Projects Delivered' },
  { value: '50+', label: 'Happy Clients' },
  { value: '10', label: 'Service Areas' },
  { value: '24/7', label: 'Support' },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44">
      <AuroraBackground />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-accent">
            <Sparkles className="h-4 w-4" />
            Innovation at the Peak of Light
          </span>

          <h1 className="font-heading mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            Transforming Ideas Into{' '}
            <span className="text-gradient">Intelligent Digital Solutions</span>
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            We build AI-powered solutions, websites, software systems, mobile
            applications, and digital products that help businesses succeed.
          </p>

          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <ButtonLink
              href="/contact"
              size="lg"
              className="group bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Get Started
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </ButtonLink>
            <ButtonLink
              href="/contact"
              size="lg"
              variant="outline"
              className="glass border-white/15 hover:bg-white/5"
            >
              Request a Quote
            </ButtonLink>
          </div>

          <div className="mt-16 grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass rounded-2xl px-4 py-6 text-center"
              >
                <div className="font-heading text-3xl font-bold text-gradient">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
