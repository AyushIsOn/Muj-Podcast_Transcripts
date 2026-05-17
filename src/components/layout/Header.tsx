import { useLocation } from 'react-router'
import { Slash } from 'lucide-react'

const breadcrumbMap: Record<string, string> = {
  '/': 'Projects',
  '/upload': 'Upload',
}

export default function Header() {
  const location = useLocation()
  const segments = location.pathname.split('/').filter(Boolean)

  return (
    <header className="flex h-16 items-center border-b border-border px-6 shrink-0 bg-background">
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
        {segments.length === 0 ? (
          <span className="font-medium text-foreground">Projects</span>
        ) : (
          <>
            <a href="/" className="hover:text-foreground transition-colors">Projects</a>
            {segments.map((seg, i) => {
              const path = '/' + segments.slice(0, i + 1).join('/')
              const label = breadcrumbMap[path] || seg
              return (
                <span key={path} className="flex items-center gap-1.5">
                  <Slash className="size-4 -rotate-12 text-border" />
                  {i === segments.length - 1 ? (
                    <span className="font-medium text-foreground">{label}</span>
                  ) : (
                    <a href={path} className="hover:text-foreground transition-colors">{label}</a>
                  )}
                </span>
              )
            })}
          </>
        )}
      </nav>
    </header>
  )
}
