import { ListTree } from 'lucide-react'
import ToCTreeNode from './ToCTreeNode'
import SegmentSummary from './SegmentSummary'
import type { ToCNode, TranscriptSegment } from '../../types'

interface ToCNavigatorProps {
  toc: ToCNode[]
  segments: TranscriptSegment[]
  activeNodeId: string | null
  onSelect: (node: ToCNode, startTime: number) => void
}

export default function ToCNavigator({ toc, segments, activeNodeId, onSelect }: ToCNavigatorProps) {
  const activeNode = toc.flatMap(n => [n, ...n.children]).find(n => n.id === activeNodeId) ?? null

  return (
    <div className="h-full flex flex-col border-r border-border bg-background">
      <div className="h-10 flex items-center gap-2 px-4 border-b border-border shrink-0">
        <ListTree className="size-4 text-muted-foreground" />
        <span className="text-sm font-medium">Topics</span>
      </div>

      <div className="flex-1 overflow-y-auto py-2">
        {toc.length === 0 ? (
          <div className="p-4 text-sm text-muted-foreground text-center">
            No topics available.
          </div>
        ) : (
          toc.map((node) => (
            <ToCTreeNode
              key={node.id}
              node={node}
              segments={segments}
              activeNodeId={activeNodeId}
              onSelect={onSelect}
            />
          ))
        )}
      </div>

      <div className="border-t border-border shrink-0">
        <SegmentSummary node={activeNode} />
      </div>
    </div>
  )
}
