import { cn } from '../../lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
}

export default function Card({ children, className, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'border border-border bg-card text-card-foreground',
        onClick && 'cursor-pointer hover:bg-muted/50 transition-colors',
        className,
      )}
    >
      {children}
    </div>
  )
}
