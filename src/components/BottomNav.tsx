import { Home, Calendar, MessageCircle, User } from 'lucide-react'
import type { Tab } from '../App'

interface Props {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
}

const tabs: { id: Tab; Icon: React.ComponentType<React.SVGProps<SVGSVGElement> & { strokeWidth?: number }>; label: string }[] = [
  { id: 'hoy',      Icon: Home,           label: 'Hoy'      },
  { id: 'semana',   Icon: Calendar,       label: 'Semana'   },
  { id: 'mensajes', Icon: MessageCircle,  label: 'Mensajes' },
  { id: 'perfil',   Icon: User,           label: 'Adrián'   },
]

export default function BottomNav({ activeTab, onTabChange }: Props) {
  return (
    <nav className="shrink-0 bg-white border-t border-slate-100">
      <div className="flex">
        {tabs.map(({ id, Icon, label }) => {
          const active = activeTab === id
          return (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 transition-all duration-200 ${
                active ? 'text-teal-600' : 'text-slate-400 hover:text-slate-500'
              }`}
            >
              <Icon
                className={`w-5 h-5 transition-transform duration-200 ${active ? 'scale-110' : ''}`}
                strokeWidth={active ? 2.5 : 1.5}
              />
              <span className={`text-[10px] font-bold ${active ? 'text-teal-600' : ''}`}>
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
