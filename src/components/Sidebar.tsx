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
    <aside className="w-56 shrink-0 h-screen bg-white border-r border-slate-200 flex flex-col shadow-md">
      {/* Logo */}
      <div className="p-5 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="bg-teal-100 p-2.5 rounded-xl shrink-0">
            <Sailboat className="w-5 h-5 text-teal-600" strokeWidth={1.5} />
          </div>
          <div>
            <p className="text-xs font-bold text-teal-500 uppercase tracking-widest leading-none mb-1">
              Bitácora
            </p>
            <p className="text-base font-bold text-teal-900 leading-tight">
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
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all duration-200 ${
                active
                  ? 'bg-teal-100 text-teal-800'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" strokeWidth={active ? 2.5 : 1.5} />
              <span className="text-base font-semibold">{label}</span>
              {active && (
                <span className="ml-auto w-2 h-2 rounded-full bg-teal-500 shrink-0" />
              )}
            </button>
          )
        })}
      </nav>

      {/* User */}
      <div className="p-4 border-t border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-orange-100 border-2 border-orange-300 flex items-center justify-center text-2xl select-none shrink-0">
            🐣
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-slate-700 truncate">Adrián G.</p>
            <p className="text-xs text-slate-500">18 meses · Pollitos</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
