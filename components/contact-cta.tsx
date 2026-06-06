import { ArrowRight, MessageSquare } from 'lucide-react'
import { ButtonLink } from '@/components/button-link'

export function ContactCta() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="glass-strong relative overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-primary/30 blur-[100px]" />
            <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-secondary/25 blur-[100px]" />
          </div>

          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-accent">
            <MessageSquare className="h-4 w-4" />
            Let&apos;s build together
          </span>
          <h2 className="font-heading mx-auto mt-6 max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Ready to transform your idea into reality?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Tell us about your project and our team will craft a tailored
            solution that fits your goals and budget.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink
              href="/contact"
              size="lg"
              className="group bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Request a Service
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </ButtonLink>
            <ButtonLink
              href="/services"
              size="lg"
              variant="outline"
              className="glass border-white/15 hover:bg-white/5"
            >
              Explore Services
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
