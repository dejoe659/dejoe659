import { ArrowRight, Target, Rocket } from 'lucide-react'
import { ButtonLink } from '@/components/button-link'

export function Overview() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-accent">
              Who We Are
            </span>
            <h2 className="font-heading mt-5 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              A technology partner built for the AI era
            </h2>
            <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
              Lumivex AI is a full-spectrum technology company specializing in
              artificial intelligence, software, web and mobile development,
              digital solutions, and educational technology. We partner with
              businesses, organizations, and individuals to turn bold ideas into
              products that scale.
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              From concept to launch and beyond, our team combines deep
              engineering expertise with thoughtful design to deliver solutions
              that drive real growth and transformation.
            </p>
            <ButtonLink
              href="/about"
              className="group mt-8 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Learn more about us
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </ButtonLink>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="glass rounded-3xl p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="font-heading mt-4 text-lg font-semibold">
                Our Mission
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                To empower businesses, organizations, and individuals through
                innovative technology solutions that drive growth and
                transformation.
              </p>
            </div>
            <div className="glass mt-0 rounded-3xl p-6 sm:mt-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                <Rocket className="h-6 w-6" />
              </div>
              <h3 className="font-heading mt-4 text-lg font-semibold">
                Our Vision
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                To be the guiding light for organizations navigating the future
                of technology, illuminating the path to intelligent
                transformation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
