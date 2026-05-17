import { useRef } from 'react'
import TranscriptLine from './TranscriptLine'
import type { TranscriptSegment } from '../../types'

interface TranscriptViewerProps {
  segments: TranscriptSegment[]
  currentTime: number
  activeSegmentId: string | null
  onSeek: (time: number) => void
}

export default function TranscriptViewer({ segments, currentTime, activeSegmentId, onSeek }: TranscriptViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div ref={containerRef} className="h-full overflow-y-auto">
      {segments.map((seg) => (
        <TranscriptLine
          key={seg.id}
          segment={seg}
          isActive={seg.id === activeSegmentId}
          currentTime={currentTime}
          onClick={onSeek}
        />
      ))}
      {segments.length === 0 && (
        <div className="flex items-center justify-center h-full text-sm text-muted-foreground">
          No transcript loaded.
        </div>
      )}
    </div>
  )
}
