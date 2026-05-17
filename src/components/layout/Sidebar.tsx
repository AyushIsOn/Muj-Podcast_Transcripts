import { Link, useLocation } from 'react-router'
import { Home, Upload, Key, PanelLeftClose, PanelLeft, Mic } from 'lucide-react'
import { cn } from '../../lib/utils'

const navItems = [
  { to: '/', icon: Home, label: 'Projects' },
  { to: '/upload', icon: Upload, label: 'Upload' },
  { to: '/setup', icon: Key, label: 'API Setup' },
]

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const location = useLocation()

  return (
    <aside
      className={cn(
        'flex flex-col border-r border-border bg-background transition-all duration-200 shrink-0',
        collapsed ? 'w-[--sidebar-width-icon]' : 'w-[--sidebar-width]',
      )}
    >
      <div className={cn('flex h-16 items-center border-b border-border shrink-0', collapsed ? 'justify-center px-2' : 'px-4')}>
        {collapsed ? (
          <Mic className="size-5 text-muted-foreground" />
        ) : (
          <Link to="/" className="flex items-center gap-2 font-semibold text-sm">
            <Mic className="size-5" />
            <span className="truncate">Transcript Navigator</span>
          </Link>
        )}
      </div>

      <nav className="flex-1 py-3 px-2 space-y-1">
        {navItems.map(({ to, icon: Icon, label }) => {
          const active = to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)
          return (
            <Link
              key={to}
              to={to}
              className={cn(
                'flex items-center gap-3 px-3 py-2 text-sm font-medium transition-colors',
                active
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                collapsed && 'justify-center px-2',
              )}
              title={collapsed ? label : undefined}
            >
              <Icon className="size-5 shrink-0" />
              {!collapsed && <span className="truncate">{label}</span>}
            </Link>
          )
        })}
      </nav>

      <div className="p-2 border-t border-border">
        <button
          onClick={onToggle}
          className="flex w-full items-center gap-3 px-3 py-2 text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          {collapsed ? <PanelLeft className="size-5 shrink-0" /> : <PanelLeftClose className="size-5 shrink-0" />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  )
}
