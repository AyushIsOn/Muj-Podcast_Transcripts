import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { cn } from '../../lib/utils'
import { formatTime } from '../../lib/utils'
import type { ToCNode, TranscriptSegment } from '../../types'

interface ToCTreeNodeProps {
  node: ToCNode
  segments: TranscriptSegment[]
  activeNodeId: string | null
  onSelect: (node: ToCNode, startTime: number) => void
  depth?: number
}

export default function ToCTreeNode({ node, segments, activeNodeId, onSelect, depth = 0 }: ToCTreeNodeProps) {
  const [expanded, setExpanded] = useState(depth < 1)
  const hasChildren = node.children.length > 0
  const isActive = activeNodeId === node.id

  const startTime = segments.find(s => node.segmentIds.includes(s.id))?.startTime ?? 0

  return (
    <div>
      <button
        onClick={() => {
          if (hasChildren) setExpanded(!expanded)
          onSelect(node, startTime)
        }}
        className={cn(
          'w-full flex items-center gap-1.5 px-3 py-1.5 text-left text-sm transition-colors',
          isActive
            ? 'bg-accent text-accent-foreground'
            : 'text-muted-foreground hover:text-foreground hover:bg-muted',
        )}
        style={{ paddingLeft: `${12 + depth * 16}px` }}
      >
        {hasChildren && (
          <ChevronRight
            className={cn('size-3.5 shrink-0 transition-transform', expanded && 'rotate-90')}
          />
        )}
        <span className="truncate flex-1">{node.title}</span>
        <span className="text-xs text-muted-foreground/60 font-mono shrink-0">{formatTime(startTime)}</span>
      </button>

      {hasChildren && expanded && (
        <div>
          {node.children.map((child) => (
            <ToCTreeNode
              key={child.id}
              node={child}
              segments={segments}
              activeNodeId={activeNodeId}
              onSelect={onSelect}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  )
}
