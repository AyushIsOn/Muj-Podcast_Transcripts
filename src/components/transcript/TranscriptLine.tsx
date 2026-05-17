import { useRef, useEffect } from 'react'
import SpeakerBadge from './SpeakerBadge'
import { formatTime, cn } from '../../lib/utils'
import type { TranscriptSegment } from '../../types'

interface TranscriptLineProps {
  segment: TranscriptSegment
  isActive: boolean
  currentTime: number
  onClick: (time: number) => void
}

export default function TranscriptLine({ segment, isActive, currentTime, onClick }: TranscriptLineProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isActive && ref.current) {
      ref.current.scrollIntoView({ block: 'center', behavior: 'smooth' })
    }
  }, [isActive])

  const isWithin = currentTime >= segment.startTime && currentTime <= segment.endTime

  return (
    <div
      ref={ref}
      className={cn(
        'group flex gap-3 px-4 py-3 border-l-2 transition-colors cursor-pointer',
        isWithin
          ? 'border-l-primary bg-primary/5'
          : isActive
            ? 'border-l-accent bg-accent/30'
            : 'border-l-transparent hover:bg-muted/50',
      )}
      onClick={() => onClick(segment.startTime)}
    >
      <button
        className="shrink-0 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors mt-0.5 select-none"
        onClick={(e) => { e.stopPropagation(); onClick(segment.startTime) }}
      >
        {formatTime(segment.startTime)}
      </button>
      <div className="min-w-0">
        {segment.speaker && (
          <SpeakerBadge speaker={segment.speaker} className="mb-1" />
        )}
        <p className={cn(
          'text-sm leading-relaxed',
          isWithin ? 'text-foreground' : 'text-muted-foreground',
        )}>
          {segment.text}
        </p>
      </div>
    </div>
  )
}
