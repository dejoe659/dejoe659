import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '@/components/button-link'
import { SectionHeading } from '@/components/section-heading'
import { ProjectCard } from '@/components/project-card'
import { projects } from '@/lib/data'

export function PortfolioPreview() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Our Work"
          title="Projects we're proud of"
          description="A selection of products we've designed, built, and shipped for clients across industries."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 6).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <ButtonLink
            href="/portfolio"
            size="lg"
            variant="outline"
            className="group glass border-white/15 hover:bg-white/5"
          >
            View Full Portfolio
            <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
