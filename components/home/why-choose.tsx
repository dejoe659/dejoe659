import { Users, Lightbulb, Wallet, Zap, Headphones } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { whyChoose } from '@/lib/data'

const icons = [Users, Lightbulb, Wallet, Zap, Headphones]

export function WhyChoose() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Why Lumivex"
          title="Why businesses choose us"
          description="We combine talent, technology, and dedication to deliver results that last."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {whyChoose.map((item, i) => {
            const Icon = icons[i % icons.length]
            return (
              <div
                key={item.title}
                className="glass flex flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading mt-5 text-base font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
