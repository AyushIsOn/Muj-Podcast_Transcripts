import { cn } from '../../lib/utils'

const speakerColors: Record<string, string> = {
  Host: 'bg-sky-500/20 text-sky-400 border-sky-500/30',
  Sarah: 'bg-violet-500/20 text-violet-400 border-violet-500/30',
  Marcus: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
}

interface SpeakerBadgeProps {
  speaker: string
  className?: string
}

export default function SpeakerBadge({ speaker, className }: SpeakerBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center border px-1.5 py-0.5 text-xs font-mono font-medium shrink-0',
        speakerColors[speaker] ?? 'bg-muted text-muted-foreground border-muted-foreground/20',
        className,
      )}
    >
      {speaker}
    </span>
  )
}
