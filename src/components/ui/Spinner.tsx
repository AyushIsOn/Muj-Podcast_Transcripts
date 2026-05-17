export default function Spinner({ className }: { className?: string }) {
  return (
    <div
      className={`size-5 animate-spin rounded-full border-2 border-current border-t-transparent ${className ?? ''}`}
      role="status"
      aria-label="Loading"
    />
  )
}
