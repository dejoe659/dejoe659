import { cn } from '@/lib/utils'

export function AuroraBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 -z-10 overflow-hidden',
        className,
      )}
    >
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-primary/30 blur-[120px] animate-float-slow" />
      <div className="absolute right-0 top-20 h-[26rem] w-[26rem] rounded-full bg-secondary/25 blur-[120px] animate-float-slow-2" />
      <div className="absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full bg-accent/20 blur-[120px] animate-float-slow" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/40 to-background" />
    </div>
  )
}
