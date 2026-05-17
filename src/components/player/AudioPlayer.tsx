import { useRef, useEffect, useState, useCallback, useMemo } from 'react'
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react'
import { formatTime } from '../../lib/utils'

const BAR_COUNT = 60
const MIN_HEIGHT = 4
const MAX_HEIGHT = 32

interface AudioPlayerProps {
  audioUrl: string | undefined
  duration: number
  currentTime: number
  isPlaying: boolean
  onPlayPause: () => void
  onSeek: (time: number) => void
  onTimeUpdate: (time: number) => void
}

export default function AudioPlayer({
  audioUrl,
  duration,
  currentTime,
  isPlaying,
  onPlayPause,
  onSeek,
  onTimeUpdate,
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [seeking, setSeeking] = useState(false)
  const [seekTime, setSeekTime] = useState(0)

  const barHeights = useMemo(() => {
    const heights: number[] = []
    for (let i = 0; i < BAR_COUNT; i++) {
      const t = i / BAR_COUNT
      const wave = Math.sin(t * Math.PI * 3) * 0.6 + Math.sin(t * Math.PI * 7) * 0.3 + Math.sin(t * Math.PI * 13) * 0.1
      const normalized = (wave + 1) / 2
      heights.push(MIN_HEIGHT + normalized * (MAX_HEIGHT - MIN_HEIGHT))
    }
    return heights
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onTime = () => onTimeUpdate(audio.currentTime)
    audio.addEventListener('timeupdate', onTime)
    return () => audio.removeEventListener('timeupdate', onTime)
  }, [onTimeUpdate])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.play().catch(() => {})
    } else {
      audio.pause()
    }
  }, [isPlaying])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (Math.abs(audio.currentTime - currentTime) > 0.5 && !seeking) {
      audio.currentTime = currentTime
    }
  }, [currentTime, seeking])

  const displayTime = seeking ? seekTime : currentTime
  const elapsedBars = duration > 0 ? Math.floor((displayTime / duration) * BAR_COUNT) : 0

  const handleSeek = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = Math.max(0, Math.min((e.clientX - rect.left) / rect.width, 1))
    const time = ratio * duration
    setSeeking(true)
    setSeekTime(time)
    onSeek(time)
  }, [duration, onSeek])

  const handleSeekEnd = useCallback(() => {
    setSeeking(false)
    const audio = audioRef.current
    if (audio) audio.currentTime = seekTime
  }, [seekTime])

  const skip = useCallback((dir: -1 | 1) => {
    const time = Math.max(0, Math.min(currentTime + dir * 10, duration))
    const audio = audioRef.current
    if (audio) audio.currentTime = time
    onSeek(time)
  }, [currentTime, duration, onSeek])

  return (
    <div className="border-t border-border bg-background">
      <audio ref={audioRef} src={audioUrl} preload="metadata" />

      <div
        className="relative cursor-pointer group px-0.5 pt-3 pb-1"
        onMouseDown={handleSeek}
        onMouseMove={(e) => { if (e.buttons === 1) handleSeek(e) }}
        onMouseUp={handleSeekEnd}
        onMouseLeave={handleSeekEnd}
      >
        <div className="flex items-end justify-center gap-px" style={{ height: MAX_HEIGHT + 8 }}>
          {barHeights.map((h, i) => {
            const isElapsed = i <= elapsedBars
            return (
              <div
                key={i}
                style={{
                  height: `${h}px`,
                  width: `${Math.max(3, (100 / BAR_COUNT) * 0.7)}%`,
                }}
                className={`transition-colors duration-150 ${
                  isElapsed
                    ? 'bg-primary/70'
                    : 'bg-muted group-hover:bg-muted-foreground/20'
                }`}
              />
            )
          })}
        </div>
      </div>

      <div className="flex items-center gap-3 px-4 h-12">
        <button
          onClick={() => skip(-1)}
          className="text-muted-foreground hover:text-foreground transition-colors"
          title="Skip back 10s"
        >
          <SkipBack className="size-4" />
        </button>

        <button
          onClick={onPlayPause}
          className="flex items-center justify-center size-8 bg-foreground text-background hover:bg-foreground/90 transition-colors"
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause className="size-4" /> : <Play className="size-4 ml-0.5" />}
        </button>

        <button
          onClick={() => skip(1)}
          className="text-muted-foreground hover:text-foreground transition-colors"
          title="Skip forward 10s"
        >
          <SkipForward className="size-4" />
        </button>

        <span className="text-xs font-mono text-muted-foreground tabular-nums ml-2">
          {formatTime(displayTime)}
          <span className="mx-1 text-muted-foreground/40">/</span>
          {formatTime(duration)}
        </span>
      </div>
    </div>
  )
}
