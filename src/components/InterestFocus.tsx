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
    <div className="bg-white rounded-2xl p-5 shadow-sm relative overflow-hidden">
      <div className="absolute top-4 right-4 bg-amber-100 p-2 rounded-full">
        <Sparkles className="w-4 h-4 text-amber-500" />
      </div>

      <h2 className="text-sm font-bold text-teal-700 mb-3 pr-10">
        🔍 Focos de Interés
      </h2>

      <div className="bg-gradient-to-br from-amber-50 to-orange-100 rounded-xl p-4 border border-amber-200 mb-4">
        <p className="text-sm text-slate-700 leading-relaxed">
          <span className="font-bold text-amber-700">¡La música!</span>{' '}
          Contacto visual con el ukelele e intentó imitar dando palmitas.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {tags.map(({ id, emoji, label, active }) => (
          <button
            key={id}
            onClick={() => toggle(id)}
            className={`text-xs font-bold px-3 py-1.5 rounded-full transition-all duration-150 ${
              active
                ? 'bg-teal-100 text-teal-800 ring-1 ring-teal-400'
                : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
            }`}
          >
            {emoji} {label}
          </button>
        ))}
      </div>
    </div>
  )
}
