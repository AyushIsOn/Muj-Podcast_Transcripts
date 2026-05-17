import { useState, useCallback, useRef } from 'react'
import { useNavigate } from 'react-router'
import { Upload, FileAudio, Check, Loader2, ArrowRight } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Progress from '../components/ui/Progress'
import { cn } from '../lib/utils'
import type { PipelineStage } from '../types'

const stages: { key: PipelineStage; label: string }[] = [
  { key: 'upload', label: 'Uploading audio file' },
  { key: 'transcribe', label: 'Transcribing with WhisperX' },
  { key: 'structure', label: 'Generating table of contents' },
  { key: 'summarize', label: 'Summarizing segments' },
  { key: 'complete', label: 'Processing complete' },
]

export default function UploadPage() {
  const navigate = useNavigate()
  const [file, setFile] = useState<File | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const [stage, setStage] = useState<PipelineStage | null>(null)
  const [progress, setProgress] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback((f: File) => {
    if (f.type.startsWith('audio/') || f.name.match(/\.(mp3|wav|m4a|ogg|flac)$/i)) {
      setFile(f)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const f = e.dataTransfer.files[0]
    if (f) handleFile(f)
  }, [handleFile])

  const startProcessing = useCallback(async () => {
    if (!file) return

    setStage('upload')
    setProgress(0)

    for (let i = 0; i < stages.length; i++) {
      const s = stages[i]!
      setStage(s.key)
      setProgress(0)

      if (s.key === 'complete') {
        setProgress(100)
        break
      }

      await new Promise<void>((resolve) => {
        const duration = 800 + Math.random() * 1200
        const start = Date.now()
        const tick = () => {
          const elapsed = Date.now() - start
          const p = Math.min((elapsed / duration) * 100, 99)
          setProgress(p)
          if (elapsed < duration) {
            requestAnimationFrame(tick)
          } else {
            resolve()
          }
        }
        requestAnimationFrame(tick)
      })
    }

    await new Promise(r => setTimeout(r, 600))
    navigate('/project/completed-1')
  }, [file, navigate])

  return (
    <div className="h-full overflow-auto">
      <div className="max-w-lg mx-auto p-6 pt-16">
        <h1 className="text-2xl font-semibold tracking-tight mb-2">Upload Audio</h1>
        <p className="text-sm text-muted-foreground mb-8">
          Upload a podcast or audio file to generate a time-stamped, navigable transcript.
        </p>

        {!stage ? (
          <>
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={cn(
                'border-2 border-dashed p-12 text-center cursor-pointer transition-colors',
                dragOver ? 'border-primary bg-primary/5' : 'border-border hover:border-muted-foreground/50',
              )}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                className="hidden"
                onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f) }}
              />
              {file ? (
                <div className="space-y-3">
                  <FileAudio className="size-12 text-primary mx-auto" />
                  <div>
                    <p className="font-medium">{file.name}</p>
                    <p className="text-sm text-muted-foreground">{(file.size / (1024 * 1024)).toFixed(1)} MB</p>
                  </div>
                  <p className="text-xs text-muted-foreground">Click to change file</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <Upload className="size-12 text-muted-foreground/40 mx-auto" />
                  <div>
                    <p className="font-medium">Drop your audio file here</p>
                    <p className="text-sm text-muted-foreground mt-1">MP3, WAV, M4A, OGG, or FLAC</p>
                  </div>
                </div>
              )}
            </div>

            {file && (
              <div className="mt-6">
                <Button onClick={startProcessing} className="w-full">
                  Process Audio
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            )}
          </>
        ) : (
          <Card className="p-6 space-y-5 animate-slide-up">
            {stages.map((s) => {
              const currentIdx = stages.findIndex(st => st.key === s.key)
              const activeIdx = stages.findIndex(st => st.key === stage)

              let icon: React.ReactNode
              if (currentIdx < activeIdx) {
                icon = <Check className="size-5 text-emerald-400" />
              } else if (currentIdx === activeIdx) {
                icon = <Loader2 className="size-5 text-primary animate-spin" />
              } else {
                icon = <div className="size-5 border-2 border-muted-foreground/30" />
              }

              return (
                <div key={s.key} className="flex items-center gap-3">
                  <div className="shrink-0">{icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className={cn(
                      'text-sm font-medium',
                      currentIdx <= activeIdx ? 'text-foreground' : 'text-muted-foreground/50',
                    )}>
                      {s.label}
                    </p>
                    {currentIdx === activeIdx && s.key !== 'complete' && (
                      <Progress value={progress} className="mt-2" />
                    )}
                  </div>
                </div>
              )
            })}

            {stage === 'complete' && (
              <div className="pt-2">
                <Button onClick={() => navigate('/project/completed-1')} className="w-full">
                  View Transcript
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            )}
          </Card>
        )}
      </div>
    </div>
  )
}
