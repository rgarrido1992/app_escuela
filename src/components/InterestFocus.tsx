import { useState } from 'react'
import { Sparkles } from 'lucide-react'

const initialTags = [
  { id: 'vision',    emoji: '👁',  label: 'Visual',    active: true  },
  { id: 'musica',    emoji: '🎵',  label: 'Música',    active: true  },
  { id: 'imitacion', emoji: '👐',  label: 'Imitación', active: true  },
  { id: 'tacto',     emoji: '🤲',  label: 'Tacto',     active: false },
  { id: 'sonido',    emoji: '🔊',  label: 'Sonidos',   active: false },
]

export default function InterestFocus() {
  const [tags, setTags] = useState(initialTags)

  const toggle = (id: string) =>
    setTags(prev => prev.map(t => t.id === id ? { ...t, active: !t.active } : t))

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm relative overflow-hidden">
      <div className="absolute top-3 right-3 bg-amber-100 p-1.5 rounded-full">
        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
      </div>

      <h2 className="text-xs font-bold text-teal-600 uppercase tracking-wide mb-2 pr-7">
        🔍 Focos de Interés
      </h2>

      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-3 border border-amber-100 mb-3">
        <p className="text-xs text-slate-600 leading-relaxed">
          <span className="font-bold text-amber-600">¡La música!</span>{' '}
          Contacto visual con el ukelele e intentó imitar dando palmitas.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {tags.map(({ id, emoji, label, active }) => (
          <button
            key={id}
            onClick={() => toggle(id)}
            className={`text-[10px] font-semibold px-2 py-1 rounded-full transition-all duration-150 ${
              active
                ? 'bg-teal-100 text-teal-700 ring-1 ring-teal-300'
                : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
            }`}
          >
            {emoji} {label}
          </button>
        ))}
      </div>
    </div>
  )
}
