'use client'

import { useState, useEffect, useCallback } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { testimonials } from '@/lib/data'
import { cn } from '@/lib/utils'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const count = testimonials.length

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count])
  const prev = () => setIndex((i) => (i - 1 + count) % count)

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="What our clients say"
          description="We measure our success by the success of the businesses we serve."
        />

        <div className="relative mx-auto mt-14 max-w-3xl">
          <div className="glass relative overflow-hidden rounded-3xl p-8 sm:p-12">
            <Quote className="absolute right-8 top-8 h-12 w-12 text-primary/20" />
            <div className="flex gap-1">
              {Array.from({ length: testimonials[index].rating }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-accent text-accent" />
              ))}
            </div>
            <blockquote className="font-heading mt-6 text-balance text-xl font-medium leading-relaxed sm:text-2xl">
              &ldquo;{testimonials[index].quote}&rdquo;
            </blockquote>
            <div className="mt-8">
              <div className="font-semibold">{testimonials[index].author}</div>
              <div className="text-sm text-muted-foreground">
                {testimonials[index].role}
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="glass flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white/10"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={cn(
                    'h-2 rounded-full transition-all',
                    i === index ? 'w-8 bg-primary' : 'w-2 bg-white/20',
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="glass flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white/10"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
