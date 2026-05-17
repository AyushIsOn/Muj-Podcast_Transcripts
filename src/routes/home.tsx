import { Link } from 'react-router'
import { Upload, FileText, Clock, ChevronRight } from 'lucide-react'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import { projects } from '../data/mock'
import { formatTime } from '../lib/utils'

export default function Home() {
  return (
    <div className="h-full overflow-auto">
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
            <p className="text-sm text-muted-foreground mt-1">Your transcript processing projects</p>
          </div>
          <Link
            to="/upload"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 text-sm font-medium transition-colors"
          >
            <Upload className="size-4" />
            New Upload
          </Link>
        </div>

        {projects.length === 0 ? (
          <Card className="p-12 text-center">
            <FileText className="size-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No projects yet</h3>
            <p className="text-sm text-muted-foreground mb-6">Upload an audio file to get started.</p>
            <Link
              to="/upload"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 text-sm font-medium"
            >
              <Upload className="size-4" />
              Upload Audio
            </Link>
          </Card>
        ) : (
          <div className="space-y-3">
            {projects.map((project) => (
              <Link key={project.id} to={`/project/${project.id}`}>
                <Card className="p-4 hover:bg-muted/50 transition-colors flex items-center justify-between group">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="size-10 bg-muted flex items-center justify-center shrink-0">
                      <FileText className="size-5 text-muted-foreground" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-medium text-sm truncate">{project.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={project.status}>{project.status}</Badge>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="size-3" />
                          {new Date(project.createdAt).toLocaleDateString()}
                        </span>
                        {project.duration > 0 && (
                          <span className="text-xs text-muted-foreground">{formatTime(project.duration)}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="size-5 text-muted-foreground/50 group-hover:text-foreground transition-colors shrink-0" />
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
