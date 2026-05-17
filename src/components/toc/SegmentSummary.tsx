import { cn } from '../../lib/utils'
import type { ToCNode } from '../../types'

interface SegmentSummaryProps {
  node: ToCNode | null
  className?: string
}

export default function SegmentSummary({ node, className }: SegmentSummaryProps) {
  if (!node) {
    return (
      <div className={cn('p-4 text-sm text-muted-foreground text-center', className)}>
        Select a topic to see its summary.
      </div>
    )
  }

  return (
    <div className={cn('p-4 animate-slide-up', className)}>
      <h4 className="text-sm font-semibold mb-1.5">{node.title}</h4>
      <p className="text-sm text-muted-foreground leading-relaxed">{node.summary}</p>
    </div>
  )
}
