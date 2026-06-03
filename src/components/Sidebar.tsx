import { Sailboat, Home, Calendar, MessageCircle, User } from 'lucide-react'
import type { Tab } from '../App'

interface Props {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
}

const tabs: { id: Tab; Icon: React.ComponentType<React.SVGProps<SVGSVGElement> & { strokeWidth?: number }>; label: string }[] = [
  { id: 'hoy',      Icon: Home,          label: 'Hoy'      },
  { id: 'semana',   Icon: Calendar,      label: 'Semana'   },
  { id: 'mensajes', Icon: MessageCircle, label: 'Mensajes' },
  { id: 'perfil',   Icon: User,          label: 'Adrián'   },
]

export default function Sidebar({ activeTab, onTabChange }: Props) {
  return (
    <aside className="w-52 shrink-0 h-screen bg-white border-r border-slate-100 flex flex-col shadow-sm">
      {/* Logo */}
      <div className="p-5 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="bg-teal-100 p-2 rounded-xl shrink-0">
            <Sailboat className="w-5 h-5 text-teal-500" strokeWidth={1.5} />
          </div>
          <div>
            <p className="text-[9px] font-bold text-teal-400 uppercase tracking-widest leading-none mb-0.5">
              Bitácora
            </p>
            <p className="text-sm font-bold text-teal-800 leading-tight">
              Diario de Adrián
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {tabs.map(({ id, Icon, label }) => {
          const active = activeTab === id
          return (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 ${
                active
                  ? 'bg-teal-50 text-teal-700'
                  : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" strokeWidth={active ? 2.5 : 1.5} />
              <span className="text-sm font-semibold">{label}</span>
              {active && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0" />
              )}
            </button>
          )
        })}
      </nav>

      {/* User */}
      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-orange-100 border-2 border-orange-200 flex items-center justify-center text-xl select-none shrink-0">
            🐣
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-600 truncate">Adrián G.</p>
            <p className="text-[10px] text-slate-400">18 meses · Pollitos</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
