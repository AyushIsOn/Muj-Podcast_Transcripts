import { useState } from 'react'
import { useParams, Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import ToCNavigator from '../components/toc/ToCNavigator'
import TranscriptViewer from '../components/transcript/TranscriptViewer'
import AudioPlayer from '../components/player/AudioPlayer'
import Badge from '../components/ui/Badge'
import { getProject } from '../data/mock'
import type { ToCNode, TranscriptSegment } from '../types'

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>()
  const project = id ? getProject(id) : undefined

  const [currentTime, setCurrentTime] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null)

  if (!project) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center space-y-4">
          <p className="text-muted-foreground">Project not found.</p>
          <Link to="/" className="text-sm text-primary hover:underline">Back to projects</Link>
        </div>
      </div>
    )
  }

  if (project.status === 'processing') {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center space-y-4">
          <p className="text-muted-foreground">Processing in progress...</p>
          <Link to="/" className="text-sm text-primary hover:underline">Back to projects</Link>
        </div>
      </div>
    )
  }

  const activeSegment = project.transcript.find(seg =>
    currentTime >= seg.startTime && currentTime <= seg.endTime
  ) ?? null

  const currentActiveNodeId = activeNodeId ?? (activeSegment ? getNodeForSegment(project.tableOfContents, activeSegment) : null)

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-3 px-4 h-10 border-b border-border shrink-0">
        <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="size-4" />
        </Link>
        <h2 className="text-sm font-medium truncate">{project.title}</h2>
        <Badge variant="completed">completed</Badge>
      </div>

      <div className="flex-1 flex min-h-0">
        <div className="w-[280px] shrink-0">
          <ToCNavigator
            toc={project.tableOfContents}
            segments={project.transcript}
            activeNodeId={currentActiveNodeId}
            onSelect={(_node: ToCNode, startTime: number) => {
              setActiveNodeId(_node.id)
              setCurrentTime(startTime)
            }}
          />
        </div>

        <div className="flex-1 min-w-0 flex flex-col">
          <div className="flex-1 overflow-hidden">
            <TranscriptViewer
              segments={project.transcript}
              currentTime={currentTime}
              activeSegmentId={activeSegment?.id ?? null}
              onSeek={(time: number) => {
                setCurrentTime(time)
                setActiveNodeId(null)
              }}
            />
          </div>

          <AudioPlayer
            audioUrl={project.audioUrl}
            duration={project.duration}
            currentTime={currentTime}
            isPlaying={isPlaying}
            onPlayPause={() => setIsPlaying(!isPlaying)}
            onSeek={(time: number) => setCurrentTime(time)}
            onTimeUpdate={(time: number) => setCurrentTime(time)}
          />
        </div>
      </div>
    </div>
  )
}

function getNodeForSegment(nodes: ToCNode[], segment: TranscriptSegment): string | null {
  for (const node of nodes) {
    if (node.segmentIds.includes(segment.id)) {
      if (node.children.length > 0) {
        for (const child of node.children) {
          if (child.segmentIds.includes(segment.id)) return child.id
        }
      }
      return node.id
    }
  }
  return nodes[0]?.id ?? null
}
