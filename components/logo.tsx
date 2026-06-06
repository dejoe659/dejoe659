import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({
  className,
  showText = true,
}: {
  className?: string
  showText?: boolean
}) {
  return (
    <Link href="/" className={cn('flex items-center gap-2.5', className)}>
      <Image
        src="/lumivex-logo.png"
        alt="Lumivex AI logo"
        width={36}
        height={36}
        className="h-9 w-9 object-contain"
        priority
      />
      {showText && (
        <span className="font-heading text-lg font-bold tracking-tight">
          Lumivex<span className="text-gradient"> AI</span>
        </span>
      )}
    </Link>
  )
}
